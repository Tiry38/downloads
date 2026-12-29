// Netz zuerst, damit immer die neueste Fassung läuft. Ohne Netz kommt die letzte.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith((async () => { const c = await caches.open('kvz'), alt = await c.match(e.request, { ignoreSearch: true })
    if (alt && e.request.url.includes('/assets/')) return alt
    try { const r = await fetch(e.request); if (r.ok) await c.put(e.request, r.clone()); return r } catch (f) { if (alt) return alt; throw f } })())
})
