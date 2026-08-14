/* Service Worker — приложение работает полностью без интернета.
   Важно: кешируем каждый файл по отдельности. Если один файл почему-то
   не скачался, остальные всё равно останутся в кеше и приложение откроется. */

const CACHE = "eng-exam-trainer-v7";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data-topics.js",
  "./data-topics-extra.js",
  "./data-short.js",
  "./data-improvise.js",
  "./data-faq.js",
  "./data-pron.js",
  "./data-grammar.js",
  "./data-generated.js",
  "./data-writing.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

async function cacheAll() {
  const cache = await caches.open(CACHE);
  const results = await Promise.all(ASSETS.map(async (url) => {
    try {
      const res = await fetch(url, { cache: "reload" });
      if (!res || !res.ok) return { url, ok: false, status: res && res.status };
      await cache.put(url, res.clone());
      return { url, ok: true };
    } catch (e) {
      return { url, ok: false, error: String(e) };
    }
  }));
  return results;
}

self.addEventListener("install", (e) => {
  e.waitUntil(cacheAll().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* переходы по страницам: сначала пробуем сеть, но при её отсутствии
     обязательно отдаём главную из кеша — иначе браузер покажет «нет интернета» */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => { const c = res.clone(); caches.open(CACHE).then(cache => cache.put(req, c)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(hit => hit || caches.match("./index.html") || caches.match("./")))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) {
        fetch(req).then(res => {
          if (res && res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
        }).catch(() => {});
        return hit;
      }
      return fetch(req)
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});

/* приложение может попросить пересобрать кеш и узнать результат */
self.addEventListener("message", (e) => {
  if (e.data === "skipWaiting") { self.skipWaiting(); return; }
  if (e.data === "precache") {
    e.waitUntil(cacheAll().then(results => {
      if (e.source) e.source.postMessage({ type: "precache-done", results });
    }));
  }
});
