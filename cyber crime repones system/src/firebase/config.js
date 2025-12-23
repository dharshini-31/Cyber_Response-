import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBJWGlUzoH5-q7xr5ZYEuvHZsenlcmegps",
    authDomain: "cyber-crime-78b4d.firebaseapp.com",
    projectId: "cyber-crime-78b4d",
    storageBucket: "cyber-crime-78b4d.firebasestorage.app",
    messagingSenderId: "186285049362",
    appId: "1:186285049362:web:c0122e76d603c252147acb"
};

console.log("🔥 Firebase Config Loaded:", firebaseConfig);

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
