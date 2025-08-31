import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import { db } from './config';
import type { App, AppFormData } from '../types';

const APPS_COLLECTION = 'apps';

export const getApps = async (): Promise<App[]> => {
  const q = query(collection(db, APPS_COLLECTION), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    screenshotUrls: doc.data().screenshotUrls || [],
    createdAt: doc.data().createdAt.toDate(),
    updatedAt: doc.data().updatedAt.toDate(),
  })) as App[];
};

export const getAppsByCategory = async (category: string): Promise<App[]> => {
  const q = query(
    collection(db, APPS_COLLECTION),
    where('category', '==', category),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    screenshotUrls: doc.data().screenshotUrls || [],
    createdAt: doc.data().createdAt.toDate(),
    updatedAt: doc.data().updatedAt.toDate(),
  })) as App[];
};

export const addApp = async (appData: AppFormData): Promise<string> => {
  const now = Timestamp.now();
  const docRef = await addDoc(collection(db, APPS_COLLECTION), {
    ...appData,
    createdAt: now,
    updatedAt: now,
  });
  return docRef.id;
};

export const updateApp = async (id: string, appData: Partial<AppFormData>): Promise<void> => {
  const docRef = doc(db, APPS_COLLECTION, id);
  await updateDoc(docRef, {
    ...appData,
    updatedAt: Timestamp.now(),
  });
};

export const deleteApp = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, APPS_COLLECTION, id));
};

export const getApp = async (id: string): Promise<App | null> => {
  const docRef = doc(db, APPS_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      screenshotUrls: data.screenshotUrls || [],
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate(),
    } as App;
  }
  return null;
};