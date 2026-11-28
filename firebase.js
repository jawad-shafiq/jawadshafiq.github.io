import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBC6wXGhrW5MSoc7Vdb3b0KkPLxhyc_Urs",
    authDomain: "jawad-protfolio.firebaseapp.com",
    projectId: "jawad-protfolio",
    storageBucket: "jawad-protfolio.firebasestorage.app",
    messagingSenderId: "976163336020",
    appId: "1:976163336020:web:b036eae9d94bbd9e68e2c1"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);