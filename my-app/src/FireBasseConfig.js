// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBy0lvKJDZSQ6bYziFJpPpdR9pbK3mSU9U",
  authDomain: "shopkeyboard-84eaa.firebaseapp.com",
  projectId: "shopkeyboard-84eaa",
  storageBucket: "shopkeyboard-84eaa.firebasestorage.app",
  messagingSenderId: "604149993681",
  appId: "1:604149993681:web:67f86668198f19286735f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);