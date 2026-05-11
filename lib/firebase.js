import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAGG3kkfcFDEl2goq-_GYmmJttmfpPAil4',
  authDomain: 'sol7-b3cd1.firebaseapp.com',
  projectId: 'sol7-b3cd1',
  storageBucket: 'sol7-b3cd1.firebasestorage.app',
  messagingSenderId: '862964720430',
  appId: '1:862964720430:web:d5d54a64f4658d942b90bf',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export { app, auth, googleProvider };
