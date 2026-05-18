// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAEbvK1wd_mQ62m2HLQMfJK3ws1a9Gd7gM",
  authDomain: "vite-contact-64bce.firebaseapp.com",
  projectId: "vite-contact-64bce",
  storageBucket: "vite-contact-64bce.firebasestorage.app",
  messagingSenderId: "98553352481",
  appId: "1:98553352481:web:88ddba47646cd00955ee60",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
