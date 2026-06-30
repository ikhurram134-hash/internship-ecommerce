import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAk37oxwe3gONtaphqzRrKE06rdjnfkSMM",
  authDomain: "internship-bcfac.firebaseapp.com",
  projectId: "internship-bcfac",
  storageBucket: "internship-bcfac.firebasestorage.app",
  messagingSenderId: "875032940256",
  appId: "1:875032940256:web:ea9966e0be3db801960a85",
  measurementId: "G-V69F8VFSKK"
};
const app = initializeApp(firebaseConfig);

// Firestore database
export const db = getFirestore(app);
export const auth =
  getAuth(app);