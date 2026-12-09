/* Service worker : permet de consulter le site hors connexion.
   Fichier généré par _build/build.mjs — ne pas modifier directement. */
const VERSION = "251026448d";
const CACHE = `lemans-${VERSION}`;
const PRECACHE = [
  "/",
  "/en/",
  "/Resultats.html",
  "/Venir.html",
  "/Lexique.html",
  "/Jeu.html",
  "/Strategie.html",
  "/FondsEcran.html",
  "/Credits.html",
  "/Statistiques.html",
  "/Vainqueurs.html",
  "/Categories.html",
  "/Course24h.html",
  "/index.html",
  "/Toyota.html",
  "/Ferrari.html",
  "/BMW.html",
  "/Cadillac.html",
  "/Peugeot.html",
  "/Alpine.html",
  "/AstonMartin.html",
  "/Genesis.html",
  "/Porsche.html",
  "/Glickenhaus.html",
  "/Circuit.html",
  "/Comprendre.html",
  "/Histoire.html",
  "/Pilotes.html",
  "/Comparateur.html",
  "/Quiz.html",
  "/Archives.html",
  "/me_contacter.html",
  "/en/Resultats.html",
  "/en/Venir.html",
  "/en/Lexique.html",
  "/en/Jeu.html",
  "/en/Strategie.html",
  "/en/FondsEcran.html",
  "/en/Credits.html",
  "/en/Statistiques.html",
  "/en/Vainqueurs.html",
  "/en/Categories.html",
  "/en/Course24h.html",
  "/en/index.html",
  "/en/Toyota.html",
  "/en/Ferrari.html",
  "/en/BMW.html",
  "/en/Cadillac.html",
  "/en/Peugeot.html",
  "/en/Alpine.html",
  "/en/AstonMartin.html",
  "/en/Genesis.html",
  "/en/Porsche.html",
  "/en/Glickenhaus.html",
  "/en/Circuit.html",
  "/en/Comprendre.html",
  "/en/Histoire.html",
  "/en/Pilotes.html",
  "/en/Comparateur.html",
  "/en/Quiz.html",
  "/en/Archives.html",
  "/en/me_contacter.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/assets/css/style.css",
  "/assets/js/cars.js",
  "/assets/js/circuit.js",
  "/assets/js/compare.js",
  "/assets/js/day.js",
  "/assets/js/engine.js",
  "/assets/js/game.js",
  "/assets/js/main.js",
  "/assets/js/quiz.js",
  "/assets/js/stats.js",
  "/assets/js/strategy.js",
  "/assets/js/tools.js",
  "/assets/js/wallpaper.js",
  "/assets/img/centenaire-800.webp",
  "/assets/img/centenaire.webp",
  "/assets/img/icon-192.png",
  "/assets/img/icon-512.png",
  "/assets/img/icon-maskable-512.png",
  "/assets/img/silhouette.svg",
  "/assets/img/toyota-3.webp",
  "/assets/fonts/barlow-condensed-600-ext.woff2",
  "/assets/fonts/barlow-condensed-600.woff2",
  "/assets/fonts/barlow-condensed-700-ext.woff2",
  "/assets/fonts/barlow-condensed-700.woff2",
  "/assets/fonts/barlow-condensed-800-ext.woff2",
  "/assets/fonts/barlow-condensed-800.woff2",
  "/assets/fonts/barlow-condensed-800i-ext.woff2",
  "/assets/fonts/barlow-condensed-800i.woff2",
  "/assets/fonts/inter-400-800-ext.woff2",
  "/assets/fonts/inter-400-800.woff2",
  "/assets/fonts/LICENCE.txt"
];

self.addEventListener("install", event => {
  // cache: "reload" évite de récupérer une ancienne version gardée par le navigateur
  // Chaque fichier est ajouté séparément : un fichier manquant ne bloque pas toute l'installation
  event.waitUntil(caches.open(CACHE)
    .then(cache => Promise.all(PRECACHE.map(u => cache.add(new Request(u, { cache: "reload" })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("lemans-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Pages : le réseau d'abord (contenu à jour), le cache si hors connexion
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
        .catch(() => caches.match(req).then(r => r || caches.match("/offline.html")))
    );
    return;
  }

  const sameOrigin = url.origin === location.origin;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !fonts) return;
  const put = res => { if (res.ok || (res.type === "opaque" && fonts)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

  // Code du site (CSS, JS, données) : toujours la dernière version, le cache seulement hors connexion
  if (sameOrigin && /\.(css|js|json|webmanifest|xml|txt)$/.test(url.pathname)) {
    event.respondWith(fetch(req, { cache: "no-cache" }).then(put).catch(() => caches.match(req, { cacheName: CACHE })));
    return;
  }

  // Images et polices : le cache d'abord (elles changent rarement), mises à jour en arrière-plan
  event.respondWith(
    caches.match(req, { cacheName: CACHE }).then(cached => {
      const network = fetch(req).then(put).catch(() => cached);
      return cached || network;
    })
  );
});
