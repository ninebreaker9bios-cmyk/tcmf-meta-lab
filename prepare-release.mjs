import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';

const version = process.argv[2];
if (!/^\d+\.\d+(?:\.\d+)?$/.test(version ?? '')) {
  throw new Error('Usage: node prepare-release.mjs <version>');
}

const local = path => new URL(path, import.meta.url);
const read = path => readFile(local(path));
const write = (path, content) => writeFile(local(path), content);
const sha256 = (bytes, format = 'hex') => createHash('sha256').update(bytes).digest(format);

const manifest = JSON.parse(await read('manifest.webmanifest'));
for (const icon of manifest.icons) icon.src = icon.src.split('?')[0] + '?v=' + version;
await write('manifest.webmanifest', JSON.stringify(manifest, null, 2) + '\n');

let html = (await read('index.html')).toString();
html = html.replace(/(<meta name="tcmf-release" content=")[^"]+"/, (_, prefix) => prefix + version + '"');
const catalogBytes = await read('meta-data.json');
const catalogIntegrity = 'sha256-' + sha256(catalogBytes, 'base64');
const registryBytes = await read('car-images.json');
const registry = JSON.parse(registryBytes);
if (registry.schemaVersion !== 1 || !registry.images || Array.isArray(registry.images)) throw new Error('Invalid car image registry');
const vehicleIds = new Set(JSON.parse(catalogBytes).vehicles.map(vehicle => vehicle.id));
const carImagePaths = Object.entries(registry.images).flatMap(([id, entry]) => {
  const fileId = entry.representativeOf ?? id;
  const representative = fileId === id || (entry.representative && entry.note && registry.images[fileId]
    && !registry.images[fileId].representativeOf && ['source', 'author', 'license', 'licenseUrl'].every(
      key => entry[key] === registry.images[fileId][key]
    ));
  if (!vehicleIds.has(id) || !/^[a-z0-9-]+$/.test(fileId) || !representative
      || entry.thumbnail !== `assets/cars/${fileId}-thumb.webp` || entry.detail !== `assets/cars/${fileId}.webp`
      || !Array.isArray(entry.edits) || !entry.edits.length) {
    throw new Error(`Invalid image mapping for ${id}`);
  }
  return [entry.thumbnail, entry.detail];
});
const imagesIntegrity = 'sha256-' + sha256(registryBytes, 'base64');
html = html.replace(/(<meta name="tcmf-images-integrity" content=")[^"]*"/, (_, prefix) => prefix + imagesIntegrity + '"');
html = html.replace(/(<meta name="tcmf-catalog-integrity" content=")[^"]*"/, (_, prefix) => prefix + catalogIntegrity + '"');
html = html.replace(/<small>VER [\d.]+<\/small>/, `<small>VER ${version}</small>`);

const assetUrls = ['index.html', `meta-data.json?v=${version}`, `car-images.json?v=${version}`,
  ...manifest.icons.map(icon => icon.src), ...carImagePaths.map(path => path + '?v=' + version)];
const tags = html.matchAll(/<(?:link|script)\b[^>]*\b(?:href|src)="[^"]+"[^>]*>/g);
for (const [tag] of tags) {
  const [, attribute, path] = tag.match(/\b(href|src)="([^"?]+)(?:\?[^"]*)?"/);
  const url = path + '?v=' + version;
  let updated = tag.replace(/\s+integrity="[^"]+"/, '').replace(
    new RegExp(attribute + '="[^"]+"'), `${attribute}="${url}"`
  );
  if (/\.(css|js)$/.test(path)) {
    updated = updated.slice(0, -1) + ` integrity="sha256-${sha256(await read(path), 'base64')}">`;
  }
  html = html.replace(tag, () => updated);
  assetUrls.push(url);
}
await write('index.html', html);

const assets = Object.fromEntries(await Promise.all([...new Set(assetUrls)].map(async url =>
  [url, sha256(await read(url.split('?')[0]))])));
const block = [
  '/* RELEASE ASSETS START */',
  `const RELEASE = ${JSON.stringify(version)};`,
  `const BUILD = ${JSON.stringify(sha256(JSON.stringify(assets)).slice(0, 16))};`,
  `const ASSETS = ${JSON.stringify(assets, null, 2)};`,
  '/* RELEASE ASSETS END */'
].join('\n');

const worker = (await read('sw.js')).toString();
const markers = /\/\* RELEASE ASSETS START \*\/[\s\S]*?\/\* RELEASE ASSETS END \*\//;
if (!markers.test(worker)) throw new Error('Service Worker release block missing');
await write('sw.js', worker.replace(markers, () => block));
