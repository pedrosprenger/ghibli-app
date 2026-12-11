import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import DrawerNavigator from './DrawerNavigator';
import Carregando from '../components/Carregando';
import { useAuth } from '../hooks/useAuth';
import { useTema } from '../hooks/useTema';

const RootStack = createNativeStackNavigator();

// Decide o fluxo: sem usuário -> Login; com usuário -> Drawer (app).
export default function AppNavigator() {
  const { user, carregando } = useAuth();
  const { cores, escuro } = useTema();

  // Enquanto o Firebase verifica se já existe sessão salva
  if (carregando) return <Carregando mensagem="Verificando sessão..." />;

  // Adapta as cores da navegação (cabeçalhos, fundo) ao tema escolhido
  const base = escuro ? DarkTheme : DefaultTheme;
  const temaNavegacao = {
    ...base,
    colors: {
      ...base.colors,
      background: cores.fundo,
      card: cores.card,
      text: cores.texto,
      border: cores.borda,
      primary: cores.primariaTexto,
    },
  };

  return (
    <NavigationContainer theme={temaNavegacao}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <RootStack.Screen name="App" component={DrawerNavigator} />
        ) : (
          <RootStack.Screen name="Login" component={LoginScreen} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
