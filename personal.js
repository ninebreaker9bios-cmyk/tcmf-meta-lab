'use strict';

const maxPhotoSide = 1280;
const maxPhotoBytes = 2 * 1024 * 1024;
let personalDatabase;

function openPersonalDatabase() {
  if (!personalDatabase) {
    personalDatabase = new Promise((resolve, reject) => {
      const request = indexedDB.open('tcmf-meta-lab', 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('personal');
        request.result.createObjectStore('photos');
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => {
          database.close();
          personalDatabase = undefined;
        };
        resolve(database);
      };
      request.onerror = () => reject(request.error);
    }).catch(error => {
      personalDatabase = undefined;
      throw error;
    });
  }
  return personalDatabase;
}

async function personalTransaction(mode, action) {
  const database = await openPersonalDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(['personal', 'photos'], mode);
    const state = transaction.objectStore('personal');
    const photos = transaction.objectStore('photos');
    let value;
    let failure;

    transaction.oncomplete = () => resolve(value);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error('Personal transaction aborted'));

    const abort = error => {
      failure = error;
      transaction.abort();
    };
    // Schedule dependent requests from within the IDB callback before the transaction can close.
    const read = (request, receive) => {
      request.onsuccess = () => {
        try {
          receive(request.result);
        } catch (error) {
          abort(error);
        }
      };
    };

    try {
      action(state, photos, read, result => { value = result; });
    } catch (error) {
      abort(error);
    }
  });
}

function readLegacyPersonal() {
  const saved = localStorage.getItem(personalKey) ?? localStorage.getItem(legacyKey);
  return saved === null ? emptyPersonal() : decodePersonal(JSON.parse(saved));
}

function loadPersonalSnapshot() {
  return personalTransaction('readwrite', (state, photos, read, result) => {
    read(state.get('current'), saved => {
      const data = saved === undefined ? readLegacyPersonal() : decodePersonal(saved);
      if (saved === undefined) state.put(data, 'current');

      read(state.get('lastBackupAt'), lastBackupAt => {
        const images = new Map();
        read(photos.openCursor(), cursor => {
          if (cursor) {
            images.set(cursor.key, cursor.value);
            cursor.continue();
          } else {
            result({data, images, lastBackupAt});
          }
        });
      });
    });
  });
}

function recordBackupExport(timestamp) {
  return personalTransaction('readwrite', state => state.put(timestamp, 'lastBackupAt'));
}

function updatePersonalData(update) {
  return personalTransaction('readwrite', (state, photos, read, result) => {
    read(state.get('current'), saved => {
      const current = saved === undefined ? readLegacyPersonal() : decodePersonal(saved);
      const changes = update(current);
      if (!changes) return;

      state.put(decodePersonal(changes.data), 'current');
      if (changes.photo?.blob) photos.put(changes.photo.blob, changes.photo.id);
      else if (changes.photo) photos.delete(changes.photo.id);
      result(changes);
    });
  });
}

function restorePersonalData({data, images}) {
  return personalTransaction('readwrite', (state, photos) => {
    state.put(data, 'current');
    photos.clear();
    for (const [id, photo] of images) photos.put(photo, id);
  });
}

function loadPhoto(blob) {
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Unsupported image'));
    image.src = url;
  }).finally(() => URL.revokeObjectURL(url));
}

async function compressPhoto(file) {
  if (!file?.size || file.size > 40 * 1024 * 1024) throw new Error('Invalid image size');
  const image = await loadPhoto(file);
  const scale = Math.min(1, maxPhotoSide / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d', {alpha: false});
  context.fillStyle = '#101413';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob?.type === 'image/jpeg' && blob.size <= maxPhotoBytes) resolve(blob);
      else reject(new Error('Could not compress image'));
    }, 'image/jpeg', 0.82);
  });
}

function photoAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function encodePersonalBackup() {
  const {data, images} = await loadPersonalSnapshot();
  const photos = await Promise.all([...images].map(async ([id, blob]) => ({id, image: await photoAsDataUrl(blob)})));
  return JSON.stringify({...data, photos}, null, 2);
}

async function decodePersonalBackup(raw) {
  const value = JSON.parse(raw);
  const data = decodePersonal(value);
  const images = new Map();
  if (value.version === 3 && !Array.isArray(value.photos)) throw new Error('Missing backup photos');
  if (value.version !== 3) return {data, images};

  const ids = new Set(data.cars.map(car => car.id));
  for (const photo of value.photos) {
    if (!hasStrings(photo, ['id', 'image']) || !ids.has(photo.id) || images.has(photo.id)
        || photo.image.length > Math.ceil(maxPhotoBytes / 3) * 4 + 23
        || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(photo.image)) throw new Error('Invalid backup image');

    const bytes = Uint8Array.from(atob(photo.image.slice(23)), char => char.charCodeAt(0));
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes.length > maxPhotoBytes) throw new Error('Invalid JPEG');
    const blob = new Blob([bytes], {type: 'image/jpeg'});
    const image = await loadPhoto(blob);
    if (Math.max(image.naturalWidth, image.naturalHeight) > maxPhotoSide) throw new Error('Invalid image dimensions');
    images.set(photo.id, blob);
  }
  return {data, images};
}
