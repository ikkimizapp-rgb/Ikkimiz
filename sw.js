// Ikkimiz — internetsiz ishlash. Yangi versiya chiqqanda VERSION ni o'zgartiring.
const VERSION = "ikkimiz-v33";
const FILES = [
  "./", "index.html", "privacy.html", "manifest.webmanifest",
  "css/app.css", "css/fonts.css",
  "js/i18n.js", "js/cards.js", "js/games.js", "js/cards2.js", "js/guides.js", "js/backend.js", "js/scenes.js", "js/scenes2.js", "js/scenes3.js", "js/scenes-p2.js", "js/articles.js", "js/pair.js", "js/vendor/firebase-app-compat.js", "js/vendor/firebase-auth-compat.js", "js/vendor/firebase-firestore-compat.js", "js/art.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon.svg",
  "fonts/NunitoSans-cyrillic-20827b.woff2", "fonts/NunitoSans-cyrillic-ext-f5807b.woff2",
  "fonts/NunitoSans-latin-9ad6ba.woff2", "fonts/NunitoSans-latin-ext-619281.woff2",
  "fonts/PlayfairDisplay-cyrillic-742f86.woff2", "fonts/PlayfairDisplay-latin-1eae3c.woff2",
  "fonts/PlayfairDisplay-latin-ext-06cc85.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Saqlangan nusxani darhol beradi va orqa fonda yangilab qo'yadi (keyingi ochilishda yangisi chiqadi)
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || c.match("index.html");
  }));
});
