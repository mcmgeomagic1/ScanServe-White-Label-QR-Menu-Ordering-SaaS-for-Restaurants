// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAOPzJ2fYAnjwgkzQu9ZELD8KZuExR100",
  authDomain: "scanserve-saas.firebaseapp.com",
  projectId: "scanserve-saas",
  storageBucket: "scanserve-saas.firebasestorage.app",
  messagingSenderId: "862991115854",
  appId: "1:862991115854:web:4ab4b9d042c0191af0051f",
  measurementId: "G-2F9PG3LE2Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app) 