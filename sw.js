// sw.js - Service Worker simple

// Quand le service worker s'installe
self.addEventListener('install', e => {
  console.log("Service Worker installé !");
});

// Quand le service worker intercepte une requête
self.addEventListener('fetch', e => {
  // Pour l'instant on ne modifie rien
  // On pourrait ici rendre l'app fonctionnelle hors-ligne
});
