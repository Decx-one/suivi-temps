const V = 'suivi-temps-v1';
const FICHIERS = ['./', './index.html', './manifest.json', './icone-192.png', './icone-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // réseau d'abord (nouvelle version si en ligne), cache sinon (hors ligne)
  e.respondWith(
    fetch(r).then(res => { const copie = res.clone(); caches.open(V).then(c => c.put(r, copie)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
