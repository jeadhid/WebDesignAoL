import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD54xPxI7EJdytBIQ2jLIUURigZAdqp0eU",
    authDomain: "webdesign-aol.firebaseapp.com",
    projectId: "webdesign-aol",
    storageBucket: "webdesign-aol.firebasestorage.app",
    messagingSenderId: "424682570189",
    appId: "1:424682570189:web:cbe8af226711b53d2f8484",
    measurementId: "G-ZS9RLW9T1K"
};

console.log("Firebase Config Check:");
console.log("API Key loaded:", process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? "YES" : "NO");
console.log("Project ID:", process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
console.log("Using mock key?", firebaseConfig.apiKey === "mock_key" ? "YES" : "NO");

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
