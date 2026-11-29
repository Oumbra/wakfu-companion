// Service worker de désinscription. L'ancienne application enregistrait `sw.js` (worker Angular
// `ngsw-worker.js`, mise en cache de toute l'application) ; le site n'en a plus besoin. Le
// navigateur revérifie ce fichier à chaque visite : cette version vide les caches de l'ancien
// worker, se désinscrit puis recharge les onglets ouverts, qui repartent sans service worker.
// À garder tant que d'anciens visiteurs peuvent revenir avec l'ancien worker installé.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key.startsWith('ngsw')).map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      for (const client of clients) client.navigate(client.url);
    })(),
  );
});
