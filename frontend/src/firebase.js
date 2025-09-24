// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBn37FZegg9lLG1SpSMASauk4bBI-cQi5Q",
  authDomain: "react-frontend-632bf.firebaseapp.com",
  projectId: "react-frontend-632bf",
  storageBucket: "react-frontend-632bf.firebasestorage.app",
  messagingSenderId: "205846428181",
  appId: "1:205846428181:web:5ca98cae97802e6cf62c1c",
  measurementId: "G-YTBNMZET9H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };