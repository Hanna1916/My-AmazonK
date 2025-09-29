import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdK3_EgFzpTXLKWb0TydJBCaY0D7lEZsQ",
  authDomain: "klone-6a435.firebaseapp.com",
  projectId: "klone-6a435",
  storageBucket: "klone-6a435.firebasestorage.app",
  messagingSenderId: "346209352623",
  appId: "1:346209352623:web:c7167582de34d006388d5a",
  measurementId: "G-E7CPWSTEDT",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
export const auth = firebase.auth();
export const db = firebase.firestore();
