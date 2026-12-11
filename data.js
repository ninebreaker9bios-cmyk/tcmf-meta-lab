'use strict';

const categories = ['Street 1', 'Street 2', 'Hypercar', 'Racing', 'Alpha GP', 'Rally',
  'Rally Raid', 'Drift', 'Dragster', 'Motocross', 'Monster Truck', 'Demolition', 'Cup Car', 'Jet', 'Plane', 'Helicopter', 'Powerboat', 'その他'];
const classifications = ['META', 'META HUNTER', 'TOP TIER', 'SITUATIONAL', 'UNVERIFIED'];
const legacyKey = 'tcmf-meta-lab-v1';
const personalKey = 'tcmf-meta-lab-v2';
const catalogKey = 'tcmf-meta-lab-catalog-v1';

const emptyPersonal = () => ({version: 3, cars: [], runs: []});
const ownershipOptions = ['未設定', '所有', '未所有'];
const performanceFields = [
  ['acceleration', '加速性能'], ['braking', 'ブレーキ性能'], ['cornering', '旋回性能'],
  ['grip', 'グリップ'], ['stability', '安定性'], ['nitro', 'ニトロ効率']
];
const speedFields = [
  ['solo', '単独走行時最高速'], ['nitro', 'ニトロ使用時最高速'], ['slipstream', 'スリップストリーム使用時最高速']
];
const transmissions = ['', 'AT', 'MT'];
const validRating = value => Number.isInteger(value) && value >= 0 && value <= 5;
const record = value => value && typeof value === 'object' && !Array.isArray(value);
const emptyCatalog = () => ({schemaVersion: 2, vehicles: [], sources: {}, updatedAt: null, identities: []});
const vehicleKey = (name, category) => JSON.stringify([
  name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase(), category
]);
const hasStrings = (item, fields) => item && fields.every(field => typeof item[field] === 'string');

function decodePersonal(value) {
  const {version, cars, runs} = value ?? {};
  if (![undefined, 1, 2, 3].includes(version) || !Array.isArray(cars) || !Array.isArray(runs)
      || !cars.every(car => hasStrings(car, ['id', 'name', 'cat', 'type', 'source', 'date', 'note'])
        && categories.includes(car.cat) && validRating(car.rating)
        && (car.catalogId === undefined || typeof car.catalogId === 'string')
        && (car.ownership === undefined || ownershipOptions.includes(car.ownership))
        && (car.performance === undefined || (record(car.performance)
          && performanceFields.every(([key]) => validRating(car.performance[key]))))
        && (car.speeds === undefined || (record(car.speeds) && speedFields.every(([key]) => {
          const entry = car.speeds[key];
          return entry === undefined || (hasStrings(entry, ['conditions', 'transmission', 'date', 'note'])
            && (entry.kmh === null || (Number.isFinite(entry.kmh) && entry.kmh > 0))
            && transmissions.includes(entry.transmission) && (entry.date === '' || validDate(entry.date)));
        }))))) {
    throw new Error('Invalid personal data');
  }

  const ids = new Set(cars.map(car => car.id));
  if (ids.size !== cars.length || !runs.every(run =>
    hasStrings(run, ['id', 'car', 'cat', 'course', 'date', 'trans', 'setup', 'note'])
    && ids.has(run.car) && Number.isFinite(run.seconds) && run.seconds > 0
    && Number.isInteger(run.laps) && run.laps > 0)) {
    throw new Error('Invalid personal records');
  }
  return {version: 3, cars, runs};
}

function sourceUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {}
  return '';
}

const validMonthOrDate = value => typeof value === 'string' && /^\d{4}-\d{2}(?:-\d{2})?$/.test(value);
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
const optionalString = value => value == null || typeof value === 'string';

function decodeCatalog(value) {
  const {schemaVersion, updatedAt, sources, vehicles} = value ?? {};
  if (![1, 2].includes(schemaVersion) || !Array.isArray(vehicles) || !vehicles.every(car =>
    hasStrings(car, ['id', 'name', 'category', 'classification']) && car.id.trim() && car.name.trim()
    && categories.includes(car.category) && classifications.includes(car.classification))) {
    throw new Error('Invalid shared catalog');
  }

  if (schemaVersion === 1) {
    // A device upgrading while offline can still display the previous cache.
    const oldSources = Object.fromEntries(vehicles.filter(car => sourceUrl(car.sourceUrl)).map(car =>
      [car.id, {name: '旧カタログの出典', url: car.sourceUrl, checkedAt: validDate(car.checkedAt) ? car.checkedAt : null}]));
    const oldVehicles = vehicles.map(car => ({
      ...car, aliases: [], feature: '', assessments: Object.hasOwn(oldSources, car.id) ? [{
        sourceId: car.id, rating: car.classification, classification: car.classification,
        ratedAt: validMonthOrDate(car.ratedAt) ? car.ratedAt : null, use: car.use
      }] : []
    }));
    const latestCheck = Object.values(oldSources).map(source => source.checkedAt).filter(Boolean).sort().at(-1);
    return decodeCatalog({schemaVersion: 2, updatedAt: latestCheck ?? null, sources: oldSources, vehicles: oldVehicles});
  }

  if ((updatedAt !== null && !validDate(updatedAt)) || !sources || typeof sources !== 'object'
      || Array.isArray(sources) || !Object.values(sources).every(source =>
        hasStrings(source, ['name', 'url']) && sourceUrl(source.url)
        && (source.checkedAt === null || validDate(source.checkedAt)))
      || !vehicles.every(car => [car.season, car.use, car.feature].every(optionalString)
        && (car.image === undefined || (hasStrings(car.image, ['path', 'credit'])
          && /^images\/[\w-]+\.(?:avif|webp|png|jpe?g)$/i.test(car.image.path) && car.image.credit.trim()))
        && Array.isArray(car.aliases) && car.aliases.every(alias => typeof alias === 'string' && alias.trim())
        && Array.isArray(car.assessments) && car.assessments.every(item =>
          hasStrings(item, ['sourceId', 'rating']) && Object.hasOwn(sources, item.sourceId)
          && (item.classification === null || classifications.includes(item.classification))
          && (item.ratedAt === null || validMonthOrDate(item.ratedAt))
          && (item.listedAt === undefined || validDate(item.listedAt))
          && optionalString(item.evaluator) && optionalString(item.use) && optionalString(item.listedName)))) {
    throw new Error('Invalid catalog evidence');
  }

  const ids = new Set();
  const names = new Map();
  for (const car of vehicles) {
    if (ids.has(car.id)) throw new Error('Duplicate shared vehicle ID');
    ids.add(car.id);
    for (const name of [car.name, ...car.aliases]) {
      const key = vehicleKey(name, car.category);
      if (names.has(key) && names.get(key) !== car.id) throw new Error('Duplicate shared vehicle name');
      names.set(key, car.id);
    }
  }
  return {schemaVersion: 2, updatedAt, sources, vehicles};
}

function readCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem(catalogKey));
    const catalog = decodeCatalog(saved);
    const identities = Array.isArray(saved.identities)
      ? saved.identities.filter(pair => Array.isArray(pair) && pair.length === 2
        && pair.every(field => typeof field === 'string'))
      : [];
    return {...catalog, identities};
  } catch {
    return emptyCatalog();
  }
}

function catalogIdentities(catalog, previous = []) {
  const identities = new Map(previous);
  for (const car of catalog.vehicles) {
    for (const name of [car.name, ...car.aliases]) identities.set(vehicleKey(name, car.category), car.id);
  }
  return identities;
}

async function fetchCatalog(previous) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  let next;
  try {
    const url = new URL('meta-data.json', document.baseURI);
    url.searchParams.set('v', document.querySelector('meta[name="tcmf-release"]').content);
    const response = await fetch(url, {
      cache: 'no-cache', credentials: 'omit', signal: controller.signal,
      integrity: document.querySelector('meta[name="tcmf-catalog-integrity"]').content
    });
    if (!response.ok) throw new Error('Shared catalog unavailable');
    next = decodeCatalog(await response.json());
  } finally {
    clearTimeout(timeout);
  }
  // Remember earlier public names so renamed catalog entries still match legacy registrations.
  const identities = catalogIdentities(next, catalogIdentities(previous, previous.identities));
  const catalog = {...next, identities: [...identities]};
  try {
    localStorage.setItem(catalogKey, JSON.stringify(catalog));
  } catch {
    // The downloaded catalog remains usable for this session.
  }
  return catalog;
}

function buildFleet(catalog, cars) {
  const shared = new Map(catalog.vehicles.map(car => [car.id, {shared: car, profiles: []}]));
  const identities = catalogIdentities(catalog, catalog.identities);
  const local = new Map();

  for (const car of cars) {
    const key = vehicleKey(car.name, car.cat);
    const group = shared.get(car.catalogId) ?? shared.get(identities.get(key));
    if (group) {
      group.profiles.push(car);
    } else {
      if (!local.has(key)) local.set(key, {shared: null, profiles: []});
      local.get(key).profiles.push(car);
    }
  }
  return [...shared.values(), ...local.values()];
}
