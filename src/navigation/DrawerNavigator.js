import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { InicioStack, FavoritosStack, HistoricoStack } from './StackNavigators';
import PerfilScreen from '../screens/PerfilScreen';
import { useAuth } from '../hooks/useAuth';
import { useTema } from '../hooks/useTema';
import { sair } from '../services/authService';

const Drawer = createDrawerNavigator();

// Conteúdo personalizado do menu lateral: cabeçalho com o usuário + rotas + tema + "Sair".
function ConteudoDrawer(props) {
  const { user } = useAuth();
  const { cores, escuro, alternarTema } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const confirmarSaida = () => {
    Alert.alert('Sair', 'Deseja realmente sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => sair() },
    ]);
  };

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.cabecalho}>
        <Text style={styles.nome}>{user?.displayName || 'Usuário'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label={escuro ? 'Tema claro' : 'Tema escuro'}
        labelStyle={{ color: cores.texto }}
        icon={({ size }) => (
          <Ionicons name={escuro ? 'sunny-outline' : 'moon-outline'} size={size} color={cores.texto} />
        )}
        onPress={alternarTema}
      />

      <DrawerItem
        label="Sair"
        labelStyle={{ color: cores.erro }}
        icon={({ size }) => <Ionicons name="log-out-outline" size={size} color={cores.erro} />}
        onPress={confirmarSaida}
      />
    </DrawerContentScrollView>
  );
}

// Drawer com ícone + nome claro em cada rota.
export default function DrawerNavigator() {
  const { cores } = useTema();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <ConteudoDrawer {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: cores.primaria },
        headerTintColor: '#fff',
        drawerActiveTintColor: cores.primariaTexto,
        drawerInactiveTintColor: cores.texto,
        drawerStyle: { backgroundColor: cores.card },
      }}
    >
      <Drawer.Screen
        name="Início"
        component={InicioStack}
        options={{
          title: 'Filmes Ghibli',
          drawerLabel: 'Início',
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Favoritos"
        component={FavoritosStack}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="heart-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Histórico"
        component={HistoricoStack}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="eye-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
    </Drawer.Navigator>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    cabecalho: {
      padding: 20,
      marginTop: -4,
      backgroundColor: cores.primaria,
      marginBottom: 8,
    },
    nome: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    email: { color: '#cfd8e6', fontSize: 13, marginTop: 2 },
  });
