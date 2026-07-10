import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAD7DDI-at6_l2YcnOv_2UbPFTRV4K-CY8",
  authDomain: "react-chat-8afc3.firebaseapp.com",
  projectId: "react-chat-8afc3",
  storageBucket: "react-chat-8afc3.firebasestorage.app",
  messagingSenderId: "524046722850",
  appId: "1:524046722850:web:1b12dec6e5c7160e57677b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);