// الصق هنا الإعدادات من Firebase > Project settings > Web app
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB1mewMgidlShGH3Nsdu75Vrqgnivx_h1c",
  authDomain: "nase-kirr.firebaseapp.com",
  projectId: "nase-kirr",
  storageBucket: "nase-kirr.firebasestorage.app",
  messagingSenderId: "308222096402",
  appId: "1:308222096402:web:9e06ad75d9625caef9d4cb",
  measurementId: "G-JMTR2L3YN1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
