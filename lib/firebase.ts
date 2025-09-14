import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCEvZxCnuvHojl1hTfk_23qNKj48rPkwpY",
  authDomain: "personal-website-c8485.firebaseapp.com",
  projectId: "personal-website-c8485",
  storageBucket: "personal-website-c8485.firebasestorage.app",
  messagingSenderId: "620942598851",
  appId: "1:620942598851:web:7adacc9ac4d52562183876",
  measurementId: "G-X6NX76FNKR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);