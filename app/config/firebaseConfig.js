// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaLB4uVdKFp2SWG5si68d9W5QBPEJ8QhY",
  authDomain: "joyseeker-edb46.firebaseapp.com",
  databaseURL:
    "https://joyseeker-edb46-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "joyseeker-edb46",
  storageBucket: "joyseeker-edb46.appspot.com",
  messagingSenderId: "1082822930234",
  appId: "1:1082822930234:web:72c341466f47544c3eaa03",
  measurementId: "G-M4E96G5H9X",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
