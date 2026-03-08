/* simple service worker that allows install prompt to fire */
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});

// Optionally cache assets here
self.addEventListener('fetch', (event) => {
  // you can implement caching strategies
});
