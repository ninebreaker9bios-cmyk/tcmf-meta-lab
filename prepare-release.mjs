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
const catalogIntegrity = 'sha256-' + sha256(await read('meta-data.json'), 'base64');
html = html.replace(/(<meta name="tcmf-catalog-integrity" content=")[^"]*"/, (_, prefix) => prefix + catalogIntegrity + '"');
html = html.replace(/<small>VER [\d.]+<\/small>/, `<small>VER ${version}</small>`);

const assetUrls = ['index.html', `meta-data.json?v=${version}`, ...manifest.icons.map(icon => icon.src)];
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
