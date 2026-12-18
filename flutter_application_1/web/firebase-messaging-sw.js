importScripts("https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDuu2e6VuYOzZdYdPHB2jmI8JMmQbOimE4",
  authDomain: "firebaseapp.com",
  projectId: "testwebproject-b108e",
  storageBucket: "testwebproject-b108e.firebasestorage.app",
  messagingSenderId: "421317461008",
  appId: "1:421317461008:web:feee5f64aa56c00aaef695"
});

const messaging = firebase.messaging();
