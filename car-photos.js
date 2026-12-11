'use strict';

let carImages = new Map();

const vehicleIcon = `<svg class="vehicle-icon" viewBox="0 0 48 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
  <path d="M6 25v-8l5-3 6-7h14l6 7 5 3v8H6Z M11 14h26 M12 20h5 M31 20h5 M9 25v3h6v-3 M33 25v3h6v-3"/>
</svg>`;

function releaseImageUrl(path) {
  const url = new URL(path, document.baseURI);
  url.searchParams.set('v', document.querySelector('meta[name="tcmf-release"]').content);
  return url.href;
}

function sharedPhotoEntry(slot) {
  return carImages.get(slot.dataset.photoCar);
}

function photoContents(carId, personalUrl, size) {
  const large = size === 'large';
  const shared = carImages.get(carId);
  const path = shared?.[large ? 'detail' : 'thumbnail'];
  const url = personalUrl || (path && releaseImageUrl(path));
  if (!url) return vehicleIcon;
  const alt = large ? (personalUrl ? '登録車両画像' : shared.subject) : '';
  return `${vehicleIcon}<img src="${esc(url)}" alt="${esc(alt)}" decoding="async" loading="${large ? 'eager' : 'lazy'}"
    data-photo-kind="${personalUrl ? 'personal' : 'shared'}">
    ${!personalUrl && shared.representative ? '<span class="photo-representative">代表画像</span>' : ''}`;
}

function vehiclePhoto(id, shared, context = 'list') {
  const personal = imageBlobs.get(id);
  if (personal && !photoUrls.has(id)) photoUrls.set(id, URL.createObjectURL(personal));
  const size = context === 'list' ? 'thumb' : 'large';
  const contents = photoContents(shared?.id, personal ? photoUrls.get(id) : null, size);
  return `<div class="vehicle-photo${context === 'detail' ? ' detail-photo' : ''}"
    data-photo-car="${esc(shared?.id)}" data-photo-size="${size}">${contents}</div>`;
}

function syncPhotoCredit(slot) {
  if (!slot.classList.contains('detail-photo')) return;
  const credit = $('photo-credit');
  if (!credit) return;
  const image = slot.querySelector('img[data-photo-kind="shared"]');
  const shared = sharedPhotoEntry(slot);
  credit.hidden = !image || !shared || !slot.classList.contains('photo-loaded');
  credit.innerHTML = credit.hidden ? '' :
    `${shared.note ? `<span class="photo-note">${esc(shared.note)}</span>` : ''}
    写真：${esc(shared.author)} ／ <a href="${esc(shared.source)}" title="${esc(shared.title)}" target="_blank" rel="noopener noreferrer">元画像</a> ／
    <a href="${esc(shared.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(shared.license)}</a> ／ ${esc(shared.edits.join('・'))}`;
}

function replacePhoto(slot, personalUrl) {
  slot.classList.remove('photo-loaded');
  slot.innerHTML = photoContents(slot.dataset.photoCar, personalUrl, slot.dataset.photoSize);
  syncPhotoCredit(slot);
}

document.addEventListener('load', event => {
  const image = event.target;
  if (!image.matches?.('.vehicle-photo > img[data-photo-kind]')) return;
  const slot = image.parentElement;
  slot.classList.add('photo-loaded');
  syncPhotoCredit(slot);
}, true);

document.addEventListener('error', event => {
  const image = event.target;
  if (!image.matches?.('.vehicle-photo > img[data-photo-kind]')) return;
  const slot = image.parentElement;
  if (image.dataset.photoKind === 'personal') {
    replacePhoto(slot, null);
  } else {
    image.remove();
    slot.classList.remove('photo-loaded');
    syncPhotoCredit(slot);
  }
}, true);

async function fetchCarImages() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(releaseImageUrl('car-images.json'), {
      cache: 'no-cache', credentials: 'omit', signal: controller.signal,
      integrity: document.querySelector('meta[name="tcmf-images-integrity"]').content
    });
    if (!response.ok) return;
    const {schemaVersion, images} = await response.json();
    if (schemaVersion !== 1 || !images || typeof images !== 'object' || Array.isArray(images)) return;

    const entries = Object.entries(images).filter(([id, entry]) => {
      const fileId = entry?.representativeOf ?? id;
      return /^[a-z0-9-]+$/.test(id) && /^[a-z0-9-]+$/.test(fileId) && entry
        && (fileId === id || (entry.representative && images[fileId] && !images[fileId].representativeOf))
        && entry.thumbnail === `assets/cars/${fileId}-thumb.webp`
        && entry.detail === `assets/cars/${fileId}.webp`
        && hasStrings(entry, ['subject', 'title', 'author', 'license', 'source', 'licenseUrl'])
        && sourceUrl(entry.source) && sourceUrl(entry.licenseUrl)
        && Array.isArray(entry.edits) && entry.edits.length && entry.edits.every(edit => typeof edit === 'string')
        && (entry.note === undefined || typeof entry.note === 'string');
    });
    carImages = new Map(entries);

    for (const slot of document.querySelectorAll('.vehicle-photo[data-photo-car]')) {
      if (!slot.querySelector('img') && sharedPhotoEntry(slot)) replacePhoto(slot, null);
    }
  } catch {
    // The catalog and personal images are independent of the shared photo registry.
  } finally {
    clearTimeout(timer);
  }
}
