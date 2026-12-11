import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
import FavoritosScreen from '../screens/FavoritosScreen';
import HistoricoScreen from '../screens/HistoricoScreen';
import DetalhesScreen from '../screens/DetalhesScreen';

const Stack = createNativeStackNavigator();

const opcoesDetalhes = { headerShown: true, title: 'Detalhes do filme' };

// Stack do "Início": Dashboard -> Detalhes
// headerShown: false porque o cabeçalho (com o botão do menu) é do Drawer.
export function InicioStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Detalhes" component={DetalhesScreen} options={opcoesDetalhes} />
    </Stack.Navigator>
  );
}

// Stack dos "Favoritos": Lista -> Detalhes
export function FavoritosStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ListaFavoritos" component={FavoritosScreen} />
      <Stack.Screen name="Detalhes" component={DetalhesScreen} options={opcoesDetalhes} />
    </Stack.Navigator>
  );
}

// Stack do "Histórico": Lista de assistidos -> Detalhes
export function HistoricoStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ListaHistorico" component={HistoricoScreen} />
      <Stack.Screen name="Detalhes" component={DetalhesScreen} options={opcoesDetalhes} />
    </Stack.Navigator>
  );
}
