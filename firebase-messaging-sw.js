// Firebase Web Push - Service Worker

importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

// Initialize Firebase in the Service Worker
firebase.initializeApp({
  apiKey: "AIzaSyBeweyTr0wRilAvPzpFg6fLFWHRK2HsAlg",
  authDomain: "test-project-8ed22.firebaseapp.com",
  projectId: "test-project-8ed22",
  storageBucket: "test-project-8ed22.firebasestorage.app",
  messagingSenderId: "95535821702",
  appId: "1:95535821702:web:7d95ecc46fff8ce3e17207"
});

// Retrieve Firebase Messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  const notificationTitle = payload.notification?.title || "Notification";
  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: "/icon.png"
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
