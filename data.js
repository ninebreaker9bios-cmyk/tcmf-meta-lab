'use strict';

const categories = ['Street 1', 'Street 2', 'Hypercar', 'Racing', 'Alpha GP', 'Rally',
  'Rally Raid', 'Drift', 'Dragster', 'Motocross', 'Monster Truck', 'Demolition', 'その他'];
const classifications = ['META', 'META HUNTER', 'TOP TIER', 'SITUATIONAL', 'UNVERIFIED'];
const legacyKey = 'tcmf-meta-lab-v1';
const personalKey = 'tcmf-meta-lab-v2';
const catalogKey = 'tcmf-meta-lab-catalog-v1';

const emptyPersonal = () => ({version: 2, cars: [], runs: []});
const emptyCatalog = () => ({vehicles: [], identities: []});
const vehicleKey = (name, category) => JSON.stringify([
  name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase(), category
]);
const hasStrings = (item, fields) => item && fields.every(field => typeof item[field] === 'string');

function decodePersonal(value) {
  const {version, cars, runs} = value ?? {};
  if (![undefined, 2].includes(version) || !Array.isArray(cars) || !Array.isArray(runs)
      || !cars.every(car => hasStrings(car, ['id', 'name', 'cat', 'type', 'source', 'date', 'note'])
        && categories.includes(car.cat) && Number.isInteger(car.rating) && car.rating >= 0 && car.rating <= 5
        && (car.catalogId === undefined || typeof car.catalogId === 'string'))) {
    throw new Error('Invalid personal data');
  }

  const ids = new Set(cars.map(car => car.id));
  if (ids.size !== cars.length || !runs.every(run =>
    hasStrings(run, ['id', 'car', 'cat', 'course', 'date', 'trans', 'setup', 'note'])
    && ids.has(run.car) && Number.isFinite(run.seconds) && run.seconds > 0
    && Number.isInteger(run.laps) && run.laps > 0)) {
    throw new Error('Invalid personal records');
  }
  return {version: 2, cars, runs};
}

function readPersonal() {
  const current = localStorage.getItem(personalKey);
  if (current !== null) return decodePersonal(JSON.parse(current));
  const legacy = localStorage.getItem(legacyKey);
  return legacy === null ? emptyPersonal() : decodePersonal(JSON.parse(legacy));
}

function writePersonal(data) {
  localStorage.setItem(personalKey, JSON.stringify(data));
}

function sourceUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {}
  return '';
}

function decodeCatalog(value) {
  const {schemaVersion, vehicles} = value ?? {};
  if (schemaVersion !== 1 || !Array.isArray(vehicles) || !vehicles.every(car =>
    hasStrings(car, ['id', 'name', 'category', 'classification']) && car.id.trim() && car.name.trim()
    && categories.includes(car.category) && classifications.includes(car.classification)
    && [car.use, car.season].every(field => field === null || typeof field === 'string')
    && (car.sourceUrl === null || (typeof car.sourceUrl === 'string' && sourceUrl(car.sourceUrl)))
    && (car.ratedAt === null || (typeof car.ratedAt === 'string' && /^\d{4}-\d{2}(?:-\d{2})?$/.test(car.ratedAt)))
    && (car.checkedAt === null || (typeof car.checkedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(car.checkedAt)))
    && typeof car.provisional === 'boolean')) {
    throw new Error('Invalid shared catalog');
  }
  if (new Set(vehicles.map(car => car.id)).size !== vehicles.length
      || new Set(vehicles.map(car => vehicleKey(car.name, car.category))).size !== vehicles.length) {
    throw new Error('Duplicate shared vehicles');
  }
  return vehicles;
}

function readCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem(catalogKey));
    const vehicles = decodeCatalog(saved);
    const identities = Array.isArray(saved.identities)
      ? saved.identities.filter(pair => Array.isArray(pair) && pair.length === 2
        && pair.every(field => typeof field === 'string'))
      : [];
    return {vehicles, identities};
  } catch {
    return emptyCatalog();
  }
}

async function fetchCatalog(previous) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  let vehicles;
  try {
    const response = await fetch('./meta-data.json', {
      cache: 'no-cache', credentials: 'omit', signal: controller.signal
    });
    if (!response.ok) throw new Error('Shared catalog unavailable');
    vehicles = decodeCatalog(await response.json());
  } finally {
    clearTimeout(timeout);
  }
  // Remember earlier public names so renamed catalog entries still match legacy registrations.
  const identities = new Map(previous.identities);
  for (const car of [...previous.vehicles, ...vehicles]) {
    identities.set(vehicleKey(car.name, car.category), car.id);
  }
  const catalog = {vehicles, identities: [...identities]};
  try {
    localStorage.setItem(catalogKey, JSON.stringify({schemaVersion: 1, ...catalog}));
  } catch {
    // The downloaded catalog remains usable for this session.
  }
  return catalog;
}

function buildFleet(catalog, cars) {
  const shared = new Map(catalog.vehicles.map(car => [car.id, {shared: car, profiles: []}]));
  const identities = new Map(catalog.identities);
  for (const car of catalog.vehicles) identities.set(vehicleKey(car.name, car.category), car.id);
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
