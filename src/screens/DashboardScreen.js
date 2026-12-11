import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Carregando from '../components/Carregando';
import FilmeCard from '../components/FilmeCard';
import { useFilmes } from '../hooks/useFilmes';
import { useFavoritos } from '../hooks/useFavoritos';
import { useAssistidos } from '../hooks/useAssistidos';
import { useTema } from '../hooks/useTema';

const FILTROS = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'favoritos', rotulo: 'Favoritos' },
  { id: 'assistidos', rotulo: 'Assistidos' },
];

const ORDENS = [
  { id: 'titulo', rotulo: 'Título' },
  { id: 'ano', rotulo: 'Ano' },
  { id: 'nota', rotulo: 'Nota' },
];

// Tela principal: lista de filmes vinda da API, com busca, filtros e ordenação.
export default function DashboardScreen({ navigation }) {
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const { filmes, carregando, atualizando, erro, offline, recarregar, atualizar } = useFilmes();
  const { ehFavorito, alternarFavorito, notaDe } = useFavoritos();
  const { ehAssistido } = useAssistidos();

  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const [ordem, setOrdem] = useState('titulo');

  if (carregando) return <Carregando mensagem="Carregando filmes..." />;

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{erro}</Text>
        <TouchableOpacity style={styles.tentar} onPress={recarregar}>
          <Text style={{ color: '#fff' }}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const termo = busca.trim().toLowerCase();
  const lista = filmes.filter((f) => {
    const bateBusca = !termo || f.title.toLowerCase().includes(termo);
    const bateFiltro =
      filtro === 'todos' ||
      (filtro === 'favoritos' && ehFavorito(f.id)) ||
      (filtro === 'assistidos' && ehAssistido(f.id));
    return bateBusca && bateFiltro;
  });

  if (ordem === 'titulo') lista.sort((a, b) => a.title.localeCompare(b.title));
  else if (ordem === 'ano') lista.sort((a, b) => Number(b.release_date) - Number(a.release_date));
  else lista.sort((a, b) => Number(b.rt_score) - Number(a.rt_score));

  const chip = (item, ativo, aoTocar) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.chip, ativo && styles.chipAtivo]}
      onPress={aoTocar}
    >
      <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{item.rotulo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {offline && (
        <Text style={styles.aviso}>
          Sem internet: mostrando a última lista salva. Puxe para atualizar.
        </Text>
      )}

      <TextInput
        style={styles.busca}
        value={busca}
        onChangeText={setBusca}
        placeholder="Buscar filme pelo título..."
        placeholderTextColor={cores.textoSuave}
      />

      <View style={styles.filtros}>
        {FILTROS.map((f) => chip(f, filtro === f.id, () => setFiltro(f.id)))}
        <Text style={styles.contador}>{lista.length} filme(s)</Text>
      </View>

      <View style={styles.filtros}>
        <Text style={styles.rotuloOrdem}>Ordenar:</Text>
        {ORDENS.map((o) => chip(o, ordem === o.id, () => setOrdem(o.id)))}
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12 }}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={atualizar}
            colors={[cores.primariaTexto]}
            tintColor={cores.primariaTexto}
          />
        }
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum filme encontrado.</Text>}
        renderItem={({ item }) => (
          <FilmeCard
            filme={item}
            favorito={ehFavorito(item.id)}
            assistido={ehAssistido(item.id)}
            notaPessoal={notaDe(item.id)}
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
    aviso: {
      backgroundColor: cores.primaria,
      color: '#fff',
      textAlign: 'center',
      padding: 8,
      fontSize: 12,
    },
    busca: {
      margin: 12,
      marginBottom: 4,
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 10,
      padding: 10,
      backgroundColor: cores.input,
      color: cores.texto,
    },
    filtros: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      marginTop: 6,
    },
    rotuloOrdem: { color: cores.textoSuave, marginRight: 8, fontSize: 13 },
    chip: {
      borderWidth: 1,
      borderColor: cores.primariaTexto,
      borderRadius: 20,
      paddingHorizontal: 14,
      paddingVertical: 6,
      marginRight: 8,
    },
    chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
    chipTexto: { color: cores.primariaTexto },
    chipTextoAtivo: { color: '#fff' },
    contador: { marginLeft: 'auto', color: cores.textoSuave, fontSize: 12 },
    vazio: { textAlign: 'center', marginTop: 40, color: cores.textoSuave },
    centro: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundColor: cores.fundo,
    },
    erro: { color: cores.erro, textAlign: 'center', marginBottom: 12 },
    tentar: {
      backgroundColor: cores.primaria,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 8,
    },
  });
