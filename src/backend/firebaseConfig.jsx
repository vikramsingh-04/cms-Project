
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {
  apiKey: "AIzaSyCbHeEfQto-iRnjC7P92NNZo6U_86alQq8",
  authDomain: "vicky-ems.firebaseapp.com",
  projectId: "vicky-ems",
  storageBucket: "vicky-ems.firebasestorage.app",
  messagingSenderId: "360385534706",
  appId: "1:360385534706:web:edce043423205709884e6b",
  measurementId: "G-EXNZPST2GB"
};


const firebaseApp = initializeApp(firebaseConfig);
let __AUTH=getAuth(firebaseApp);
let __DB=getFirestore(firebaseApp);
export default firebaseApp;
export {__AUTH,__DB};

//^JAIMIN personal firebase configuration