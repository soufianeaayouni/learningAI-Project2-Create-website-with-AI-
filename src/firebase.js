// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD4YNN3S70Pd1S3bpJ0BsyNL48aEeUofpk",
    authDomain: "hireai-3a969.firebaseapp.com",
    projectId: "hireai-3a969",
    storageBucket: "hireai-3a969.firebasestorage.app",
    messagingSenderId: "318035787032",
    appId: "1:318035787032:web:82583ab87b3d09a570b26d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
