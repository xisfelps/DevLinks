import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA3eshNsVYtkCxt_l3NoA97IU7vpp9QrlM",
  authDomain: "devlink-84d59.firebaseapp.com",
  projectId: "devlink-84d59",
  storageBucket: "devlink-84d59.firebasestorage.app",
  messagingSenderId: "887376661620",
  appId: "1:887376661620:web:d5a82abd8955a03e821521",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
