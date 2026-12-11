import React, { useMemo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../hooks/useTema';

export default function FilmeCard({
  filme,
  favorito,
  assistido,
  notaPessoal,
  onPress,
  onFavoritar,
}) {
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const detalhes = [filme.release_date, filme.running_time ? `${filme.running_time} min` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: filme.image }} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={2}>
          {filme.title}
        </Text>
        {!!detalhes && <Text style={styles.sub}>{detalhes}</Text>}
        {!!filme.director && (
          <Text style={styles.sub} numberOfLines={1}>
            Direção: {filme.director}
          </Text>
        )}
        <View style={styles.linha}>
          <Ionicons name="star" size={14} color={cores.estrela} />
          <Text style={styles.notaTexto}>{filme.rt_score}/100</Text>
        </View>
        {(assistido || notaPessoal > 0) && (
          <View style={styles.linha}>
            {assistido && (
              <View style={styles.selo}>
                <Ionicons name="eye" size={12} color="#fff" />
                <Text style={styles.seloTexto}>Assistido</Text>
              </View>
            )}
            {notaPessoal > 0 && (
              <Text style={styles.suaNota}>Sua nota: {notaPessoal}★</Text>
            )}
          </View>
        )}
      </View>
      {onFavoritar && (
        <TouchableOpacity onPress={onFavoritar} hitSlop={10} style={styles.coracao}>
          <Ionicons
            name={favorito ? 'heart' : 'heart-outline'}
            size={26}
            color={favorito ? cores.favorito : cores.textoSuave}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: cores.card,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: cores.borda,
      padding: 8,
      marginBottom: 10,
      alignItems: 'center',
    },
    imagem: { width: 70, height: 100, borderRadius: 8, backgroundColor: cores.borda },
    info: { flex: 1, marginLeft: 12 },
    titulo: { fontSize: 16, fontWeight: '600', color: cores.texto },
    sub: { fontSize: 12, color: cores.textoSuave, marginTop: 3 },
    linha: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    notaTexto: { marginLeft: 4, fontSize: 12, color: cores.texto },
    selo: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cores.primaria,
      borderRadius: 10,
      paddingHorizontal: 8,
      paddingVertical: 2,
      marginRight: 8,
    },
    seloTexto: { color: '#fff', fontSize: 11, marginLeft: 4 },
    suaNota: { fontSize: 12, color: cores.texto },
    coracao: { padding: 6 },
  });
