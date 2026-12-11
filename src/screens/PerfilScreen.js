import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet, Alert, Switch } from 'react-native';
import { updateProfile } from 'firebase/auth';
import Carregando from '../components/Carregando';
import BotaoPrimario from '../components/BotaoPrimario';
import { useAuth } from '../hooks/useAuth';
import { useFavoritos } from '../hooks/useFavoritos';
import { useAssistidos } from '../hooks/useAssistidos';
import { useTema } from '../hooks/useTema';
import { buscarPerfil, salvarPerfil } from '../services/firestoreService';

// Perfil do usuário: lê e grava no Firestore (users/{uid}) e mostra estatísticas.
export default function PerfilScreen() {
  const { user } = useAuth();
  const { cores, escuro, alternarTema } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const { favoritos } = useFavoritos();
  const { assistidos } = useAssistidos();

  const [nome, setNome] = useState('');
  const [bio, setBio] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    let ativo = true;
    (async () => {
      try {
        const perfil = await buscarPerfil(user.uid);
        if (!ativo) return;
        setNome(perfil?.nome || user.displayName || '');
        setBio(perfil?.bio || '');
      } catch (e) {
        Alert.alert('Erro', 'Não foi possível carregar o perfil.');
      } finally {
        if (ativo) setCarregando(false);
      }
    })();
    return () => {
      ativo = false;
    };
  }, [user]);

  const salvar = async () => {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'O nome não pode ficar vazio.');
      return;
    }
    setSalvando(true);
    try {
      await salvarPerfil(user.uid, { nome: nome.trim(), email: user.email, bio: bio.trim() });
      await updateProfile(user, { displayName: nome.trim() });
      Alert.alert('Pronto', 'Perfil atualizado com sucesso!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar o perfil.');
    } finally {
      setSalvando(false);
    }
  };

  if (carregando) return <Carregando mensagem="Carregando perfil..." />;

  // Estatísticas calculadas a partir dos dados do Firestore
  const minutos = assistidos.reduce((soma, f) => soma + (f.running_time || 0), 0);
  const horas = (minutos / 60).toFixed(1);
  const avaliados = favoritos.filter((f) => f.nota > 0);
  const media = avaliados.length
    ? (avaliados.reduce((soma, f) => soma + f.nota, 0) / avaliados.length).toFixed(1)
    : '-';

  const estatistica = (valor, rotulo) => (
    <View style={styles.estat}>
      <Text style={styles.estatValor}>{valor}</Text>
      <Text style={styles.estatRotulo}>{rotulo}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>{(nome || user.email || '?')[0].toUpperCase()}</Text>
      </View>

      <View style={styles.estatisticas}>
        {estatistica(favoritos.length, 'Favoritos')}
        {estatistica(assistidos.length, 'Assistidos')}
        {estatistica(`${horas}h`, 'Assistidas')}
        {estatistica(media, 'Nota média')}
      </View>

      <View style={styles.linhaSwitch}>
        <Text style={styles.textoSwitch}>Tema escuro</Text>
        <Switch value={escuro} onValueChange={alternarTema} />
      </View>

      <Text style={styles.label}>E-mail</Text>
      <Text style={styles.email}>{user.email}</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Seu nome"
        placeholderTextColor={cores.textoSuave}
      />

      <Text style={styles.label}>Sobre você</Text>
      <TextInput
        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
        value={bio}
        onChangeText={setBio}
        placeholder="Conte um pouco sobre você e seus filmes favoritos"
        placeholderTextColor={cores.textoSuave}
        multiline
      />

      <BotaoPrimario titulo="Salvar alterações" onPress={salvar} carregando={salvando} />
    </ScrollView>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: cores.fundo },
    avatar: {
      width: 90,
      height: 90,
      borderRadius: 45,
      backgroundColor: cores.primaria,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: 16,
    },
    avatarTexto: { color: '#fff', fontSize: 38, fontWeight: 'bold' },
    estatisticas: {
      flexDirection: 'row',
      backgroundColor: cores.card,
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 12,
      paddingVertical: 12,
      marginBottom: 8,
    },
    estat: { flex: 1, alignItems: 'center' },
    estatValor: { fontSize: 20, fontWeight: 'bold', color: cores.primariaTexto },
    estatRotulo: { fontSize: 11, color: cores.textoSuave, marginTop: 2 },
    linhaSwitch: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    textoSwitch: { fontSize: 15, color: cores.texto },
    label: { fontSize: 14, marginTop: 14, marginBottom: 4, color: cores.textoSuave },
    email: { fontSize: 16, color: cores.texto },
    input: {
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 10,
      padding: 12,
      backgroundColor: cores.input,
      color: cores.texto,
      fontSize: 16,
    },
  });
