// Notifiche del portale FIRS UWR. Non tiene in memoria pagine né dati: fa solo questo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch (err) { /* messaggio vuoto */ }
  e.waitUntil(self.registration.showNotification(n.title || 'FIRS UWR', {
    body: n.body || 'Apri il portale per i dettagli.', tag: n.tag, icon: 'icon-192.png', data: { url: n.navigate }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  // sempre una pagina fresca: quella già aperta potrebbe avere dati vecchi
  e.waitUntil(self.clients.openWindow((e.notification.data && e.notification.data.url) || './'));
});
