import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBD5ja6zQrV76CqsiGmfuR6l1xOZgB3E3U",
  authDomain: "nexus-connect-22afc.firebaseapp.com",
  projectId: "nexus-connect-22afc",
  storageBucket: "nexus-connect-22afc.firebasestorage.app",
  messagingSenderId: "136844165948",
  appId: "1:136844165948:web:892f6c6cac289e9a5a9439"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();