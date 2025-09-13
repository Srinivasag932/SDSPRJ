// Function to create a new user document on signup
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/firebase';

export const createUserDocument = async (user, role = 'student') => {
  const userRef = doc(db, 'users', user.uid);
  const userData = {
    uid: user.uid,
    email: user.email,
    name: user.displayName || '',
    role: role,
    phone: ''
  };
  await setDoc(userRef, userData, { merge: true });
};