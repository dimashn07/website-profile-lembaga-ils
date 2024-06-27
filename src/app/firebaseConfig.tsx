import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCOVWUcBNB9FrSh-5deZJeBv-XAcTwwC70",
  authDomain: "inisiatif-lampung-sehat.firebaseapp.com",
  projectId: "inisiatif-lampung-sehat",
  storageBucket: "inisiatif-lampung-sehat.appspot.com",
  messagingSenderId: "712599851493",
  appId: "1:712599851493:web:29f4828f01126290e7df0c",
  measurementId: "G-ZDP6HB4H14"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage }