
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
//import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDHdNXV_iFBvYBeEJOEGmtl1Bzs3ZfVU4U",
  authDomain: "cineclube-iflix.firebaseapp.com",
  projectId: "cineclube-iflix",
  storageBucket: "cineclube-iflix.firebasestorage.app",
  messagingSenderId: "934673667275",
  appId: "1:934673667275:web:9edd68a13d2e91447cb74e",
  measurementId: "G-V7GRKYPZXV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);

export const db = getFirestore(app);
