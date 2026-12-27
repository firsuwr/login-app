// Solo per la pagina di prova: vale unicamente dentro /login-app/prova-notifiche/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch (err) { /* messaggio vuoto */ }
  e.waitUntil(self.registration.showNotification(n.title || 'FIRS UWR', { body: n.body || '', icon: '../icon-192.png', data: { url: n.navigate } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow((e.notification.data && e.notification.data.url) || './'));
});
