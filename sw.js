'use strict';
// Generated into dist/sw.js at build time (build id + precache list injected). Prompt-to-update, kill switch via kill.json.
const BUILD = '8239d4a833';
const PRECACHE = ["assets/ApiPage-DPGm3kch.js","assets/BackupPage-DOqcuyon.js","assets/ChecklistPage-D7dWEK3-.js","assets/ExportPage-DaBOGObI.js","assets/GooglePage-B-H13izL.js","assets/ImportPage-CTmtoIfL.js","assets/MapPage-UdDk_HLD.js","assets/OfflinePage-DRLYgGCS.js","assets/PrivacyPage-bKjsd2cu.js","assets/ProgressPage-CGaYcXYL.js","assets/SearchPage-BJAz31cE.js","assets/SettingsPage-DM1Dq3OV.js","assets/SharePage-COe_OlQU.js","assets/StaysPage-Dv6U2ZeO.js","assets/SummaryPage-DD5ZKVeu.js","assets/SyncPage-D1SKJo6i.js","assets/TransportPage-Cx7R9-o1.js","assets/VersionsPage-vSJJnhtt.js","assets/WalletPage-YivtUGu0.js","assets/crosshair-BuryMSin.js","assets/download-D0cV5vbr.js","assets/formats-CPrP5w80.js","assets/index-DTgsKXny.js","assets/index-DaEQU5IF.css","assets/maplibre-gl-BcKXODBH.js","assets/maplibre-gl-qvkd0SPb.css","assets/maplibre-gl-worker-B9FtPRkf.mjs","assets/rotate-ccw-CnSGv9MX.js","assets/route-Cx1aNKE8.js","assets/shield-check-CI6SxRJf.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
const CACHE = 'atlas-' + BUILD;
const SCOPE = self.registration.scope;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // cache:'reload' bypasses the HTTP cache: a stale index.html must never be paired with a newer file list.
    for (const u of ['./', ...PRECACHE.map((p) => './' + p)]) {
      const res = await fetch(new Request(u, { cache: 'reload' }));
      if (!res.ok) throw new Error('precache failed: ' + u);
      await c.put(u, res);
    }
    // consistency check: every asset referenced by the cached index must be in the cache, otherwise this install is rejected (the old version keeps working).
    const html = await (await c.match('./')).text();
    for (const m of html.matchAll(/(?:src|href)="[^"]*?(assets\/[^"]+)"/g)) {
      if (!(await c.match('./' + m[1]))) throw new Error('index references a file that is not cached: ' + m[1]);
    }
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('atlas-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', (e) => {
  if (e.data === 'skip') self.skipWaiting();
  if (e.data === 'build' && e.ports[0]) e.ports[0].postMessage(BUILD);
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/kill.json')) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match(SCOPE).then((hit) => hit || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
