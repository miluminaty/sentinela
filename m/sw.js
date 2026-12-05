// Offline support: network first (always the newest texts), cached copy when there is no signal.
const CACHE = "sentinela-m-v5";
const SHELL = ["./", "index.html", "m.css?v=2", "m.js?v=4", "check.js?v=3", "manifest.webmanifest", "icon-192.png", "../logo.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (/\.mobileconfig$/i.test(new URL(r.url).pathname)) return;   // let iOS handle profile downloads itself
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match("./"))));
});
