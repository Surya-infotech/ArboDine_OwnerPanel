/* global importScripts, firebase, clients */
// Firebase Cloud Messaging Service Worker for ArboDine Owner Panel
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyABJIzDXVAvSsvUiUxBkzy2-8_sYbF305Y",
  authDomain: "arbordy-business-solutions.firebaseapp.com",
  projectId: "arbordy-business-solutions",
  storageBucket: "arbordy-business-solutions.firebasestorage.app",
  messagingSenderId: "304936126950",
  appId: "1:304936126950:web:56b0ab840f3c239eb56e27"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Handle background messages
// Note: If FCM payload has a 'notification' object, Firebase SDK automatically displays it.
// We only call showNotification manually if it is a data-only payload to prevent duplicates.
messaging.onBackgroundMessage((payload) => {
  if (!payload.notification) {
    const notificationTitle = payload.data?.title || "ArboDine Notification";
    const notificationOptions = {
      body: payload.data?.body || "",
      icon: payload.data?.icon || "/logo.png",
      badge: "/logo.png",
      tag: payload.data?.tag || payload.data?.type || "arbodine_notification",
      data: payload.data || {},
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
  }
});

// Handle notification click to navigate to the target URL
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(targetUrl) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});