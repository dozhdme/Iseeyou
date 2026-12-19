// updated: 2026-12-18
/* IntelLearn — service worker (PWA)
 * Stratégie : réseau d'abord, cache en secours. Les fichiers sont ainsi toujours
 * à jour après un déploiement, tout en restant disponibles hors ligne.
 * Incrémente CACHE_VERSION à chaque release majeure pour purger les anciens caches.
 */
const CACHE_VERSION = "intel-learn-v7";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./courses.min.js",
  "./caseStudies.min.js",
  "./translations.min.js",
  "./scriptsData.min.js",
  "./shopData.min.js",
  "./questions.min.js",
  "./tools.min.js",
  "./glossary.min.js",
  "./checklists.min.js",
  "./supabase-config.min.js",
  "./profile.min.js",
  "./app.min.js",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => undefined)
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("intel-learn-") && key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = request.mode === "navigate";
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      const networkPromise = fetch(request)
        .then(async (response) => {
          if (response && response.ok) {
            await cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => null);
      event.waitUntil(networkPromise);

      const fresh = await networkPromise;
      if (fresh) return fresh;

      const cached = await cache.match(request);
      if (cached) return cached;
      if (isNavigation) {
        const index = await cache.match("./index.html");
        if (index) return index;
      }
      return Response.error();
    })()
  );
});
