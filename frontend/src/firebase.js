// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_API_KEY,
  authDomain: "ghureasi-subham.firebaseapp.com",
  projectId: "ghureasi-subham",
  storageBucket: "ghureasi-subham.firebasestorage.app",
  messagingSenderId: "374177765229",
  appId: "1:374177765229:web:ca6262db6615120be06c64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { app, auth };  
// const auth = getAuth(app);

// const googleProvider= new GoogleAuthProvider();
// export {auth,googleProvider};
// // project-374177765229
