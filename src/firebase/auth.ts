import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';
import type { User } from '../types';

const ADMIN_EMAIL = 'archanakumariak117@gmail.com';

export const signIn = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

export const signUp = async (email: string, password: string) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  
  // Create user document
  const userData: User = {
    uid: result.user.uid,
    email: result.user.email!,
    isAdmin: result.user.email === ADMIN_EMAIL
  };
  
  await setDoc(doc(db, 'users', result.user.uid), userData);
  return result.user;
};

export const signOut = () => firebaseSignOut(auth);

export const checkIsAdmin = async (user: FirebaseUser): Promise<boolean> => {
  if (user.email === ADMIN_EMAIL) return true;
  
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.data()?.isAdmin || false;
};