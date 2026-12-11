import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useTema } from '../hooks/useTema';

export default function Carregando({ mensagem = 'Carregando...' }) {
  const { cores } = useTema();
  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <ActivityIndicator size="large" color={cores.primariaTexto} />
      <Text style={[styles.texto, { color: cores.textoSuave }]}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  texto: { marginTop: 12, fontSize: 15 },
});
