import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTema } from '../hooks/useTema';

export default function BotaoPrimario({ titulo, onPress, carregando = false, secundario = false }) {
  const { cores } = useTema();
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: secundario ? 'transparent' : cores.primaria },
        secundario && { borderWidth: 1, borderColor: cores.primariaTexto },
        carregando && { opacity: 0.7 },
      ]}
      onPress={onPress}
      disabled={carregando}
    >
      {carregando ? (
        <ActivityIndicator color={secundario ? cores.primariaTexto : '#fff'} />
      ) : (
        <Text style={[styles.texto, { color: secundario ? cores.primariaTexto : '#fff' }]}>
          {titulo}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  texto: { fontSize: 16, fontWeight: '600' },
});
