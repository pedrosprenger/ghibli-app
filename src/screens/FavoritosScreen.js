import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Carregando from '../components/Carregando';
import FilmeCard from '../components/FilmeCard';
import { useFavoritos } from '../hooks/useFavoritos';
import { useAssistidos } from '../hooks/useAssistidos';
import { useFilmes } from '../hooks/useFilmes';
import { useTema } from '../hooks/useTema';

// Lista os favoritos salvos no Firestore (atualiza em tempo real).
export default function FavoritosScreen({ navigation }) {
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const { favoritos, carregando, erro, alternarFavorito } = useFavoritos();
  const { ehAssistido } = useAssistidos();
  const { filmes, carregando: carregandoFilmes } = useFilmes();

  if (carregando || carregandoFilmes) return <Carregando mensagem="Carregando favoritos..." />;

  // O Firestore guarda só um resumo; aqui juntamos com os dados completos da API.
  const completos = favoritos.map((fav) => ({
    ...(filmes.find((f) => f.id === fav.id) || fav),
    nota: fav.nota || 0,
  }));

  return (
    <View style={styles.container}>
      {!!erro && <Text style={styles.erro}>{erro}</Text>}
      <FlatList
        data={completos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Você ainda não tem favoritos.{'\n'}Toque no coração de um filme no Início.
          </Text>
        }
        renderItem={({ item }) => (
          <FilmeCard
            filme={item}
            favorito
            assistido={ehAssistido(item.id)}
            notaPessoal={item.nota}
            onPress={() => navigation.navigate('Detalhes', { filme: item })}
            onFavoritar={() => alternarFavorito(item)}
          />
        )}
      />
    </View>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    vazio: { textAlign: 'center', marginTop: 40, color: cores.textoSuave, lineHeight: 22 },
    erro: { color: cores.erro, textAlign: 'center', marginTop: 12 },
  });
