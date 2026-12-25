/* Robert To do – service worker
   Bewaart de app zodat hij ook zonder internet opent.
   Pas CACHE aan bij elke nieuwe versie van de app.
   Raakt alleen eigen caches aan: To Do Jassie draait op hetzelfde webadres. */
const CACHE = "todo-robert-26.12.5";
const SHELL = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "favicon.png", "icon-192.png", "icon-512.png"];
const FIREBASE = ["https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"];
const EXTERN = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];

/* ---- offline ---- */
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))).then(() =>
    // Firebase meteen meenemen, zodat de app al na de eerste keer openen offline werkt
    Promise.all(FIREBASE.map(u => fetch(u, { mode: "no-cors" }).then(r => c.put(u, r)).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("todo-robert-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const eigen = url.origin === location.origin;
  if (!eigen && !EXTERN.includes(url.hostname)) return; // Firestore e.d. niet aanraken

  // De app zelf: eerst online (zodat updates direct binnenkomen), anders uit de cache
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        // GitHub Pages laat de browser een pagina 10 minuten bewaren; "no-cache" vraagt altijd of er een nieuwere is
        const res = await fetch(req.url, { cache: "no-cache" });
        if (res.ok) { const c = await caches.open(CACHE); c.put("index.html", res.clone()); }
        return res;
      } catch (_) {
        return (await (await caches.open(CACHE)).match("index.html")) || Response.error();
      }
    })());
    return;
  }
  // Overige bestanden: direct uit de cache, op de achtergrond bijwerken
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
