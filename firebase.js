import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6RPugsD0erV6-N4-3gucfKAH1oryD9Ho",
  authDomain: "yamus-tailoring.firebaseapp.com",
  projectId: "yamus-tailoring",
  storageBucket: "yamus-tailoring.firebasestorage.app",
  messagingSenderId: "727802159988",
  appId: "1:727802159988:web:2a54cb38936fbd23764221",
  measurementId: "G-W03L3VGT0X"
};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };