// ---------------------------------------------------------------
// Configuração do Firebase
// Substitua os valores abaixo pelos do SEU projeto:
// Console Firebase > Configurações do projeto > Seus apps > App da Web > Configuração do SDK
// ---------------------------------------------------------------
import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyDaoWJE4Up1z9IQDECffNKw-yLP6cN0MgY",
  authDomain: "ghibli-app-3b1f9.firebaseapp.com",
  projectId: "ghibli-app-3b1f9",
  storageBucket: "ghibli-app-3b1f9.firebasestorage.app",
  messagingSenderId: "876570881046",
  appId: "1:876570881046:web:defe979491dda938985937",
  measurementId: "G-1ELJPNE1RF"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// No celular, a sessão do usuário fica salva no AsyncStorage (continua logado ao reabrir o app).
// Na web, o getAuth padrão já persiste a sessão.
let auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (e) {
    // Se já foi inicializado (ex.: Fast Refresh), reaproveita a instância existente.
    auth = getAuth(app);
  }
}

const db = getFirestore(app);

export { app, auth, db };
