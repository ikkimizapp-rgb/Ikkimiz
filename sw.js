// Ikkimiz — internetsiz ishlash. Yangi versiya chiqqanda VERSION ni o'zgartiring.
const VERSION = "ikkimiz-v52";
const FILES = [
  "./", "index.html", "privacy.html", "manifest.webmanifest",
  "css/app.css", "css/fonts.css",
  "js/i18n.js", "js/cards.js", "js/games.js", "js/cards2.js", "js/guides.js", "js/fbconf.js", "js/backend.js", "js/scenes.js", "js/scenes2.js", "js/scenes3.js", "js/scenes-p2.js", "js/water.js", "js/scenes4.js", "js/articles.js", "js/pair.js", "js/remote.js", "js/vendor/firebase-app-compat.js", "js/vendor/firebase-auth-compat.js", "js/vendor/firebase-firestore-compat.js", "js/art.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon.svg",
  "fonts/NunitoSans-cyrillic-20827b.woff2", "fonts/NunitoSans-cyrillic-ext-f5807b.woff2",
  "fonts/NunitoSans-latin-9ad6ba.woff2", "fonts/NunitoSans-latin-ext-619281.woff2",
  "fonts/CormorantGaramond-cyrillic-ext-c18dbd.woff2", "fonts/CormorantGaramond-cyrillic-ac78c6.woff2",
  "fonts/CormorantGaramond-latin-ext-a9e49e.woff2", "fonts/CormorantGaramond-latin-74db05.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Internet bo'lsa — har doim eng yangi versiya (tarmoqdan), bo'lmasa — saqlangan nusxa.
// Katta va o'zgarmaydigan fayllar (kutubxonalar, shriftlar, rasmlar) xotiradan darhol beriladi.
const STATIC = /\/(js\/vendor|fonts|icons)\//;
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = () => c.match(e.request, { ignoreSearch: true });
    if (STATIC.test(e.request.url)) {
      const h = await hit(); if (h) return h;
    }
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 5000);
      const r = await fetch(e.request, { cache: "no-cache", signal: ctl.signal }); clearTimeout(t);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await hit()) || (e.request.mode === "navigate" ? c.match("index.html") : Response.error());
    }
  }));
});
