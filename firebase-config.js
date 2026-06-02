// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyBubgcSpvEbG50RsK66YH_k6fQiFFbdyjSY",
  authDomain: "mykonosss.firebaseapp.com",
  projectId: "mykonosss",
  storageBucket: "mykonosss.firebasestorage.app",
  messagingSenderId: "263529029594",
  appId: "1:263529029594:web:147ee80799a8fb22792ae3",
  measurementId: "G-XH9WPMYXQL"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();