// SupplyCraft service worker: keeps a copy of the game on the device so it opens and plays offline.
// The game page is fetched fresh whenever the device is online, so updates arrive as usual.
// Copyright 2026 Kshitij Gupta. Licensed under the Apache License, Version 2.0.
const CACHE = 'supplycraft-v2';
const CORE = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', event => {
  // the teacher pack is saved too, but the game must not fail to install if it can't be
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE).then(() => cache.add('./teacher').catch(() => {}))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('supplycraft-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // pages (the game and the teacher pack): network first, so players get updates; the saved copy when offline
  if (req.mode === 'navigate') {
    const key = /\/teacher(\.html)?$/.test(new URL(req.url).pathname) ? './teacher' : './';
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok && !res.redirected) caches.open(CACHE).then(cache => cache.put(key, res.clone()));
          return res;
        })
        .catch(() => caches.match(key))
    );
    return;
  }

  // icons and the manifest: saved copy first, refreshed in the background
  event.respondWith(
    caches.match(req).then(hit => {
      const fresh = fetch(req).then(res => {
        if (res.ok) caches.open(CACHE).then(cache => cache.put(req, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || fresh;
    })
  );
});
