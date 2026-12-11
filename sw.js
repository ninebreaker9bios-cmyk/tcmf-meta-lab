'use strict';

/* RELEASE ASSETS START */
const RELEASE = "0.6";
const BUILD = "ffaa06d90e940f62";
const ASSETS = {
  "index.html": "620b930c4eaae34baee88fd0c8a9c644fc5570797aa02ec8501d98a4202dc41c",
  "meta-data.json?v=0.6": "a266713d37520dc381cbb91271018ae0ce3551aa49cd4d35d4cfaa320b7784bf",
  "icons/meta-lab-192.png?v=0.6": "fd25a15770d4d396727b5659a1a69aa850181910c4e2b168c17092495ab29e41",
  "icons/meta-lab-512.png?v=0.6": "82af31eb4c28543d95f934227b9918df693068dadd0d2f21a709ef22fed8f82e",
  "manifest.webmanifest?v=0.6": "e4aedc56303f847d7775a4891530d18e6c11bb53800e3cec32e6d22c2ca3f1d3",
  "app.css?v=0.6": "757de1861b045d99b278c59cda2feb461854134e86f9084384c594f4049ef9d8",
  "icons/meta-lab-180.png?v=0.6": "ddd8b15c774daa185f068c3c2eec9d12897df1371ceefff5c7f03ec59659f4eb",
  "data.js?v=0.6": "88058c5a2f9a548987c8d30d03ad7bcab794957f73948fce1dbcb9da3dbf0814",
  "personal.js?v=0.6": "19f278f1c7724de8b6fd124cbbac83612a6a2d628243df965630ef95c2319853",
  "analysis.js?v=0.6": "ba786c46d0267c8b25d1e05ec6f510134f32c8a0b009a11f4f4a5c94c5faf83a",
  "mine.js?v=0.6": "8c7e4603ad6ae474233a8731663c7942b5305176cbd4886d65c24cf675ec4475",
  "trend.js?v=0.6": "35911f1a03e81187bb4ebecd0d916d964726768c7bd234d7ce1b9ce59aa157d9",
  "vehicle.js?v=0.6": "8ae5c728107f409f0d10a9e6ffd43be2c71087478b5edeec38bcccc88db857f0",
  "compare.js?v=0.6": "c70082b423cbbd0edef8f195f569eb43cc0efcdc413236fc32749302eb6c2a78",
  "app.js?v=0.6": "87a95e4aedf6bd10616fd8745bf90299cc07e8c2829cf3d9bf2878649ec49245",
  "pwa.js?v=0.6": "71e86a909ae9b28883eea1cf4b93b95d28c38dc6c2acb41858f8aa8f38be39d2"
};
/* RELEASE ASSETS END */

const scope = new URL(self.registration.scope);
const cachePrefix = 'tcmf-meta-lab:' + scope.href + ':';
const releaseCache = cachePrefix + RELEASE + ':' + BUILD;
const assets = new Map(Object.entries(ASSETS).map(([path, hash]) => [new URL(path, scope).href, hash]));
const indexUrl = new URL('index.html', scope).href;
const activeMarker = new URL('._tcmf_active', scope).href;

async function verifiedFetch(url) {
  const response = await fetch(url, {cache: 'no-store', credentials: 'omit', redirect: 'error'});
  if (!response.ok) throw new Error('Release file unavailable');
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== assets.get(url)) throw new Error('Release file checksum mismatch');
  return response;
}

async function installRelease() {
  // Stage the whole release before writing anything. A failed install leaves the controller in place.
  const entries = await Promise.all([...assets.keys()].map(async url => [url, await verifiedFetch(url)]));
  const existing = (await caches.keys()).includes(releaseCache);
  const cache = await caches.open(releaseCache);
  try {
    for (const [url, response] of entries) await cache.put(url, response);
  } catch (error) {
    if (!existing) await caches.delete(releaseCache);
    throw error;
  }
}

async function previousReleases() {
  const names = (await caches.keys()).filter(name => name.startsWith(cachePrefix) && name !== releaseCache);
  const active = [];
  for (const name of names.reverse()) {
    const cache = await caches.open(name);
    if (await cache.match(activeMarker)) active.push(name);
  }
  return active;
}

async function activateRelease() {
  try {
    const cache = await caches.open(releaseCache);
    await cache.put(activeMarker, new Response(RELEASE));
    const previous = await previousReleases();
    // Keep one known-good release for fallback and for its still-open pages.
    await Promise.all(previous.slice(1).map(name => caches.delete(name)));
  } catch {
    // Cleanup is optional. The verified release is already installed.
  }
  await self.clients.claim();
}

async function releaseAsset(url) {
  const cache = await caches.open(releaseCache).catch(() => null);
  const cached = await cache?.match(url).catch(() => null);
  if (cached) return cached;
  if (assets.has(url)) {
    try {
      const response = await verifiedFetch(url);
      // A full or unavailable cache should not prevent a verified network response.
      await cache?.put(url, response.clone()).catch(() => {});
      return response;
    } catch {}
  }
  for (const name of await previousReleases().catch(() => [])) {
    const previous = await caches.open(name);
    const response = await previous.match(url);
    if (response) return response;
  }
  return new Response('アプリの保存済みファイルが見つかりません。オンラインで開き直してください。', {
    status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}
  });
}

self.addEventListener('install', event => event.waitUntil(installRelease()));
self.addEventListener('activate', event => event.waitUntil(activateRelease()));
self.addEventListener('message', event => {
  if (!event.source?.url?.startsWith(scope.href)) return;
  if (event.data === 'TCMF_RELEASE') event.ports[0]?.postMessage(RELEASE);
  if (event.data === 'TCMF_ACTIVATE') event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope.href)) return;

  const url = new URL(request.url);
  if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === new URL(indexUrl).pathname)) {
    event.respondWith(releaseAsset(indexUrl));
  } else if (assets.has(url.href) || url.searchParams.has('v')) {
    event.respondWith(releaseAsset(url.href));
  }
});
