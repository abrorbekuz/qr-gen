const CACHE = "qr-studio-v1";
const SHELL = ["./", "manifest.json", "icon.png"];
const LIBS = [
  "pyscript.net",
  "cdn.jsdelivr.net",
  "pypi.org",
  "files.pythonhosted.org",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
async function save(request) {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const cached = () => caches.match(e.request, { ignoreVary: true });
  if (url.origin === location.origin)
    e.respondWith(
      save(e.request).catch(async () => (await cached()) || Response.error()),
    );
  else if (LIBS.includes(url.hostname))
    e.respondWith(cached().then((hit) => hit || save(e.request)));
});
