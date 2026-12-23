const CACHE = "qr-studio-v1";
const SHELL = ["./", "manifest.json", "icon.png"];
const LIBS = ["pyscript.net", "cdn.jsdelivr.net", "pypi.org", "files.pythonhosted.org",
              "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.allSettled(SHELL.map(u => c.add(u))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
async function save(request) {
  const response = await fetch(request);
  if (response.ok) {
    const copy = response.clone();
    // a blocked or full cache must not break the page
    caches.open(CACHE).then(c => c.put(request, copy)).catch(() => {});
  }
  return response;
}
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const cached = () => caches.match(e.request, {ignoreVary: true}).catch(() => undefined);
  if (url.origin === location.origin)
    e.respondWith(save(e.request).catch(async () => (await cached()) || Response.error()));
  else if (LIBS.includes(url.hostname))
    e.respondWith(cached().then(hit => hit || save(e.request)));
});
