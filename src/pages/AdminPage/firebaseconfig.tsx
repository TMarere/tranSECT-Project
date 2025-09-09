import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyBvGdo7BWf6YMIzfTg_eCANl0vfy_6FlpI",
  authDomain: "escom-transect.firebaseapp.com",
  projectId: "escom-transect",
  storageBucket: "escom-transect.firebasestorage.app",
  messagingSenderId: "87746088247",
  appId: "1:87746088247:web:2e9741191b7dee59089eb2",
  measurementId: "G-9P87ZZ879T"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default firebaseConfig;