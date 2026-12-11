import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Carregando from '../components/Carregando';
import FilmeCard from '../components/FilmeCard';
import { useAssistidos } from '../hooks/useAssistidos';
import { useFavoritos } from '../hooks/useFavoritos';
import { useFilmes } from '../hooks/useFilmes';
import { useTema } from '../hooks/useTema';

// Histórico: filmes que o usuário marcou como assistidos (Firestore, em tempo real).
export default function HistoricoScreen({ navigation }) {
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const { assistidos, carregando, erro } = useAssistidos();
  const { ehFavorito, notaDe } = useFavoritos();
  const { filmes, carregando: carregandoFilmes } = useFilmes();

  if (carregando || carregandoFilmes) return <Carregando mensagem="Carregando histórico..." />;

  const completos = assistidos.map((a) => filmes.find((f) => f.id === a.id) || a);

  return (
    <View style={styles.container}>
      {!!erro && <Text style={styles.erro}>{erro}</Text>}
      <FlatList
        data={completos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum filme assistido ainda.{'\n'}Abra um filme e toque em "Marcar assistido".
          </Text>
        }
        renderItem={({ item }) => (
          <FilmeCard
            filme={item}
            assistido
            favorito={ehFavorito(item.id)}
            notaPessoal={notaDe(item.id)}
            onPress={() => navigation.navigate('Detalhes', { filme: item })}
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
