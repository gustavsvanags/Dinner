// Vienkāršs servisa darbinieks: vispirms mēģina internetu (lai cenas vienmēr ir jaunākās),
// bet bez interneta atver pēdējo saglabāto versiju.
const CACHE = "vakarinas-v4";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
