importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDJUx_eRBYQCUJBJgaw8USe0ZUonFFxdM4",
  authDomain: "sheetal-bakery-live-cake-f483b.firebaseapp.com",
  projectId: "sheetal-bakery-live-cake-f483b",
  storageBucket: "sheetal-bakery-live-cake-f483b.firebasestorage.app",
  messagingSenderId: "700574373965",
  appId: "1:700574373965:web:194f739fa0616a9bcda404"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || "SHEETAL BAKERY";
  const options = {
    body: payload.data?.body || "તમને નવો ઓર્ડર મળ્યો છે!",
    icon: "/favicon.ico",
    data: {
      url: "https://sheetal-bakery-live-cake-shop-admin.pages.dev/"
    },
    tag: "sheetal-new-order",
    renotify: true
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(
      event.notification.data.url
    )
  );
});
