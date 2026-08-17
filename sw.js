// Service worker for Asistent Adrian PWA.
// Currently just enables "Add to Home Screen" + local notifications.
// Ready to receive real push messages later (see push handler below)
// once a server-side sender (e.g. a Firebase Cloud Function) is wired up.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

// Stub for future background push notifications.
self.addEventListener('push', (event) => {
  let data = { title: 'Asistent', body: 'Ai o notificare noua.' };
  try { data = event.data.json(); } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'Asistent', {
      body: data.body || '',
      icon: 'icon.svg',
      badge: 'icon.svg'
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('./index.html');
    })
  );
});
