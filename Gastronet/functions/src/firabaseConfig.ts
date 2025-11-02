import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAjsF1ehIjN5NixjzCyohwfPE6JAZU-nT0",
    authDomain: "gastronet-512e2.firebaseapp.com",
    projectId: "gastronet-512e2",
    storageBucket: "gastronet-512e2.firebasestorage.app",
    messagingSenderId: "347891207097",
    appId: "1:347891207097:web:8857b17f17426fa9edc468"
};

const app = initializeApp(firebaseConfig);

export { app };
export const db = getFirestore(app);
export const auth = getAuth(app);