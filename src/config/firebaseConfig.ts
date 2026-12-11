
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getApp, getApps, initializeApp } from 'firebase/app';

import {
    getAuth,
    // @ts-expect-error React Native-specific export resolved by Metro
    getReactNativePersistence,
    initializeAuth,
} from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyCxnpuZGkAgYArA7iiJhRxghWuLoNk11F0",
  authDomain: "studymate-8da7b.firebaseapp.com",
  projectId: "studymate-8da7b",
  storageBucket: "studymate-8da7b.firebasestorage.app",
  messagingSenderId: "445084299995",
  appId: "1:445084299995:web:2a72f204b98a8fd2bd52fe",
  measurementId: "G-5L6MWTWTK2"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();
