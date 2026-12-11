import React, { useMemo } from 'react';
import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Estrelas from '../components/Estrelas';
import { useFavoritos } from '../hooks/useFavoritos';
import { useAssistidos } from '../hooks/useAssistidos';
import { useTema } from '../hooks/useTema';
import { sinopsePt } from '../data/sinopses';

// Tela de detalhes de um filme (recebe o filme pelos parâmetros da navegação).
export default function DetalhesScreen({ route }) {
  const { filme } = route.params;
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const { ehFavorito, alternarFavorito, notaDe, avaliar } = useFavoritos();
  const { ehAssistido, alternarAssistido } = useAssistidos();

  const favorito = ehFavorito(filme.id);
  const assistido = ehAssistido(filme.id);
  const sinopse = sinopsePt(filme);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Image source={{ uri: filme.movie_banner || filme.image }} style={styles.banner} />

      <View style={styles.corpo}>
        <Text style={styles.titulo}>{filme.title}</Text>
        {!!filme.original_title && (
          <Text style={styles.original}>
            {filme.original_title} ({filme.original_title_romanised})
          </Text>
        )}

        <View style={styles.botoes}>
          <TouchableOpacity
            style={[styles.botao, styles.botaoFav, favorito && styles.botaoFavAtivo]}
            onPress={() => alternarFavorito(filme)}
          >
            <Ionicons
              name={favorito ? 'heart' : 'heart-outline'}
              size={20}
              color={favorito ? '#fff' : cores.favorito}
            />
            <Text style={[styles.botaoTexto, { color: favorito ? '#fff' : cores.favorito }]}>
              {favorito ? 'Favorito' : 'Favoritar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, styles.botaoAss, assistido && styles.botaoAssAtivo]}
            onPress={() => alternarAssistido(filme)}
          >
            <Ionicons
              name={assistido ? 'eye' : 'eye-outline'}
              size={20}
              color={assistido ? '#fff' : cores.primariaTexto}
            />
            <Text style={[styles.botaoTexto, { color: assistido ? '#fff' : cores.primariaTexto }]}>
              {assistido ? 'Assistido' : 'Marcar assistido'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.rotuloNota}>Sua nota</Text>
          {favorito ? (
            <Estrelas valor={notaDe(filme.id)} onChange={(n) => avaliar(filme.id, n)} />
          ) : (
            <Text style={styles.dica}>Favorite o filme para poder dar uma nota.</Text>
          )}
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.info}>Lançamento: {filme.release_date}</Text>
          {!!filme.running_time && <Text style={styles.info}>Duração: {filme.running_time} min</Text>}
          {!!filme.director && <Text style={styles.info}>Direção: {filme.director}</Text>}
          {!!filme.producer && <Text style={styles.info}>Produção: {filme.producer}</Text>}
          <Text style={styles.info}>Nota (Rotten Tomatoes): {filme.rt_score}/100</Text>
        </View>

        {!!sinopse && (
          <>
            <Text style={styles.secao}>Sinopse</Text>
            <Text style={styles.descricao}>{filme.description}</Text>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    banner: { width: '100%', height: 200, backgroundColor: cores.borda },
    corpo: { padding: 16 },
    titulo: { fontSize: 24, fontWeight: 'bold', color: cores.primariaTexto },
    original: { color: cores.textoSuave, marginTop: 2, marginBottom: 12 },
    botoes: { flexDirection: 'row', marginBottom: 14, marginTop: 4 },
    botao: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderRadius: 10,
      paddingVertical: 10,
    },
    botaoFav: { borderColor: cores.favorito, marginRight: 8 },
    botaoFavAtivo: { backgroundColor: cores.favorito },
    botaoAss: { borderColor: cores.primariaTexto },
    botaoAssAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
    botaoTexto: { marginLeft: 6, fontWeight: '600', fontSize: 13 },
    cardInfo: {
      backgroundColor: cores.card,
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 12,
      padding: 12,
      marginBottom: 14,
    },
    rotuloNota: { color: cores.textoSuave, fontSize: 13, marginBottom: 6 },
    dica: { color: cores.textoSuave, fontSize: 13 },
    info: { fontSize: 14, color: cores.texto, marginVertical: 2 },
    secao: { fontSize: 18, fontWeight: '600', marginBottom: 6, color: cores.texto },
    descricao: { fontSize: 14, lineHeight: 21, color: cores.texto },
  });
