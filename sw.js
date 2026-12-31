// Guarda o app no celular. Com internet, busca a versão nova; sem internet, usa a guardada.
const CACHE = "planner-v1";
const ARQUIVOS = ["./","index.html","manifest.json","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
