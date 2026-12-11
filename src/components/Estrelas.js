import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../hooks/useTema';

// Avaliação de 0 a 5 estrelas. Sem onChange, só exibe. Tocar na mesma estrela zera a nota.
export default function Estrelas({ valor = 0, onChange, tamanho = 28 }) {
  const { cores } = useTema();
  return (
    <View style={{ flexDirection: 'row' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <TouchableOpacity
          key={n}
          disabled={!onChange}
          onPress={() => onChange(n === valor ? 0 : n)}
          hitSlop={4}
        >
          <Ionicons
            name={n <= valor ? 'star' : 'star-outline'}
            size={tamanho}
            color={cores.estrela}
            style={{ marginRight: 4 }}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}
