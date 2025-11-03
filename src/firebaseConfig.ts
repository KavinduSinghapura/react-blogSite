// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAW7IO2Iwj_igIa0P3uH39uW6NZP2CYLn8",
  authDomain: "my-auth-app-df90a.firebaseapp.com",
  projectId: "my-auth-app-df90a",
  storageBucket: "my-auth-app-df90a.firebasestorage.app",
  messagingSenderId: "854503826708",
  appId: "1:854503826708:web:764b434d35b4f5453bce01",
  measurementId: "G-LB50LJ87TW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);