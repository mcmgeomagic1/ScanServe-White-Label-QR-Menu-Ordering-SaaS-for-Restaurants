import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore, connectFirestoreEmulator } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBAOPzJ2fYAnjwgkzQu9ZELD8KZuExR100",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "scanserve-saas.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "scanserve-saas",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "scanserve-saas.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "862991115854",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:862991115854:web:4ab4b9d042c0191af0051f",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-2F9PG3LE2Q"
};

console.log("Firebase Config:", {
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain,
  // Don't log the full API key for security
  apiKeyPrefix: firebaseConfig.apiKey.substring(0, 10) + "..."
});

// Initialize Firebase
let app: FirebaseApp;
let db: Firestore;

if (typeof window === 'undefined') {
  // Server-side
  console.log("Initializing Firebase on server");
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    console.log("Firebase app initialized on server");
  } else {
    app = getApps()[0];
    console.log("Using existing Firebase app on server");
  }
  db = getFirestore(app);
  console.log("Firestore instance created on server");
} else {
  // Client-side
  console.log("Initializing Firebase on client");
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    console.log("Firebase app initialized on client");
  } else {
    app = getApps()[0];
    console.log("Using existing Firebase app on client");
  }
  db = getFirestore(app);
  console.log("Firestore instance created on client");
}

export { db };