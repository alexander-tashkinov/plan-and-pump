import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';  sen för auth
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebaseConfig.js';

const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app); kommer behövas för auth
export const db = getFirestore(app);
