// Service worker for SEG Digital Hub phone notifications (sent by the School Portal Firebase project). Must sit next to digital-hub.html (same folder).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyAmATKmyTWQqqyNDqxbzN4CdTKAyzG1Dq4",
  authDomain: "c2epe-school-share-and-post.firebaseapp.com",
  projectId: "c2epe-school-share-and-post",
  storageBucket: "c2epe-school-share-and-post.firebasestorage.app",
  messagingSenderId: "109849107156",
  appId: "1:109849107156:web:0b67b05f3511d2f0893941"
});
firebase.messaging();   // the notification text is shown automatically by the browser
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(self.registration.scope);
  }));
});
