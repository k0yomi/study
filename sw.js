// 오프라인용: 앱 파일을 저장해 두고, 열 때마다 저장본을 먼저 보여 준 뒤 뒤에서 새 버전을 받아 둔다(다음 실행에 반영).
const CACHE = "study-v5";
const CORE = ["./", "index.html", "manifest.webmanifest", "data/korean.js", "data/korean-q.js", "data/korean-texts.js", "data/datascience.js", "data/datascience-code.js", "data/chemistry.js", "data/oh-img.js", "icons/apple-touch-icon.png", "icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: same });
    const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
