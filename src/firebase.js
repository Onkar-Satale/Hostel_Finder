import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

//Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC1gh995ljHj6EywI5yyQpMrjsG6vTnwKY",
  authDomain: "hostel-finder-37f25.firebaseapp.com",
  projectId: "hostel-finder-37f25",
  storageBucket: "hostel-finder-37f25.firebasestorage.app",
  messagingSenderId: "542392818123",
  appId: "1:542392818123:web:facbdb850cf8842c75fe4e",
  measurementId: "G-B494JJNVST"
};

//Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Export services to use in other files
export { auth, db };
