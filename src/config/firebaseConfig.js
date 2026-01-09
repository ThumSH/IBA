import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; 


const firebaseConfig = {
   apiKey: "AIzaSyBlcIN2eyUr8nuEVFJETb67sqdIV_lfOEs",
  authDomain: "intelligent-baking-assistant.firebaseapp.com",
  projectId: "intelligent-baking-assistant",
  storageBucket: "intelligent-baking-assistant.firebasestorage.app",
  messagingSenderId: "668107209566",
  appId: "1:668107209566:web:13fdc9abe05ea5b74e2dcf"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); 