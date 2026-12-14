// 인터넷이 되면 항상 최신 파일을 먼저 받고(받으면서 저장), 오프라인일 때만 저장본을 쓴다.
const CACHE = "study-v6";
const CORE = ["./", "index.html", "manifest.webmanifest", "data/korean.js", "data/korean-q.js", "data/korean-texts.js", "data/datascience.js", "data/datascience-code.js", "data/chemistry.js", "data/oh-img.js", "icons/apple-touch-icon.png", "icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return;
  if (font) { // 글꼴은 잘 안 바뀌니 저장본 먼저
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(req)) || fetch(req).then(r => { c.put(req, r.clone()); return r; })));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const r = await fetch(req, { cache: "no-store" });
      if (r.ok) c.put(req, r.clone());
      return r;
    } catch (err) {
      return (await c.match(req, { ignoreSearch: true })) || Response.error();
    }
  }));
});
