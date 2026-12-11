// O gesture-handler precisa ser o PRIMEIRO import (exigência do Drawer).
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { TemaProvider, useTema } from './src/hooks/useTema';
import { AuthProvider } from './src/hooks/useAuth';
import AppNavigator from './src/navigation/AppNavigator';

function Conteudo() {
  const { escuro } = useTema();
  return (
    <>
      <StatusBar style={escuro ? 'light' : 'dark'} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <TemaProvider>
      <AuthProvider>
        <Conteudo />
      </AuthProvider>
    </TemaProvider>
  );
}
