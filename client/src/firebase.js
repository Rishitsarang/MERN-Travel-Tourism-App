// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
//temporary souls firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-travel-tourism-3bfa4.firebaseapp.com",
  projectId: "mern-travel-tourism-3bfa4",
  storageBucket: "mern-travel-tourism-3bfa4.appspot.com",   // ✔ FIXED
  messagingSenderId: "1015023257528",
  appId: "1:1015023257528:web:7b19f646b174f3e9c4714d",
};



// Initialize Firebase
export const app = initializeApp(firebaseConfig);
