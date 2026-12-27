/* NOMIA service worker — offline cache (network-first for the app shell so updates arrive immediately;
   cache-first for i18n/* and data/* packs, which are versioned through ?v=<build>) */
const CACHE = 'nomia-v23.uf1f69390';
const SHELL = ['./', './index.html', './i18n/keys.js?v=1.2.1'];   // esențiale
const EXTRA = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];   // opționale
/*fff-upd*/self.addEventListener('message',function(e){if(e.data&&(e.data==='SKIP_WAITING'||e.data.type==='SKIP_WAITING'))self.skipWaiting();});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===self.location.origin&&u.pathname.endsWith('/version.json')){e.stopImmediatePropagation();e.respondWith(fetch(e.request,{cache:'no-store'}));}});
self.addEventListener('install', e => {
  // dacă un fișier esențial nu se descarcă, instalarea eșuează și rămân worker-ul și cache-ul vechi
  const req = u => new Request(u, {cache: 'reload'});
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(req)).then(() => Promise.all(EXTRA.map(u => c.add(req(u)).catch(() => {}))))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nomia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/(i18n|data)\/[^/]+\.js$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
