import React, { useMemo, useState } from 'react';
import {
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import BotaoPrimario from '../components/BotaoPrimario';
import { entrar, registrar, recuperarSenha, traduzirErro } from '../services/authService';
import { useTema } from '../hooks/useTema';

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Tela de Login / Registro (alternada por um estado)
export default function LoginScreen() {
  const { cores } = useTema();
  const styles = useMemo(() => criarStyles(cores), [cores]);

  const [modoRegistro, setModoRegistro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const validar = () => {
    if (modoRegistro && !nome.trim()) return 'Digite seu nome.';
    if (!EMAIL_VALIDO.test(email.trim())) return 'Digite um e-mail válido.';
    if (!senha) return 'Digite a senha.';
    if (modoRegistro && senha.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (modoRegistro && senha !== confirmar) return 'As senhas não conferem.';
    return '';
  };

  const enviar = async () => {
    const mensagem = validar();
    if (mensagem) {
      setErro(mensagem);
      return;
    }
    setErro('');
    setCarregando(true);
    try {
      if (modoRegistro) {
        await registrar({ nome, email, senha });
      } else {
        await entrar({ email, senha });
      }
      // Ao logar, o onAuthStateChanged (useAuth) troca a navegação automaticamente.
    } catch (e) {
      setErro(traduzirErro(e));
      setCarregando(false);
    }
  };

  const esqueciSenha = async () => {
    if (!EMAIL_VALIDO.test(email.trim())) {
      setErro('Digite seu e-mail para recuperar a senha.');
      return;
    }
    try {
      await recuperarSenha(email);
      setErro('');
      Alert.alert('Pronto', 'Enviamos um e-mail para redefinir sua senha.');
    } catch (e) {
      setErro(traduzirErro(e));
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: cores.fundo }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>🌿 Ghibli App</Text>
        <Text style={styles.subtitulo}>
          {modoRegistro ? 'Crie sua conta' : 'Entre para ver os filmes'}
        </Text>

        {modoRegistro && (
          <>
            <Text style={styles.label}>Nome</Text>
            <TextInput
              style={styles.input}
              value={nome}
              onChangeText={setNome}
              placeholder="Seu nome"
              placeholderTextColor={cores.textoSuave}
            />
          </>
        )}

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="voce@email.com"
          placeholderTextColor={cores.textoSuave}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          placeholder={modoRegistro ? 'Mínimo 6 caracteres' : 'Sua senha'}
          placeholderTextColor={cores.textoSuave}
          secureTextEntry
        />

        {modoRegistro && (
          <>
            <Text style={styles.label}>Confirmar senha</Text>
            <TextInput
              style={styles.input}
              value={confirmar}
              onChangeText={setConfirmar}
              placeholder="Repita a senha"
              placeholderTextColor={cores.textoSuave}
              secureTextEntry
            />
          </>
        )}

        {!!erro && <Text style={styles.erro}>{erro}</Text>}

        <BotaoPrimario
          titulo={modoRegistro ? 'Cadastrar' : 'Entrar'}
          onPress={enviar}
          carregando={carregando}
        />

        <BotaoPrimario
          secundario
          titulo={modoRegistro ? 'Já tenho conta' : 'Criar uma conta'}
          onPress={() => {
            setErro('');
            setModoRegistro(!modoRegistro);
          }}
        />

        {!modoRegistro && (
          <Text style={styles.link} onPress={esqueciSenha}>
            Esqueci minha senha
          </Text>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const criarStyles = (cores) =>
  StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    logo: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: cores.primariaTexto },
    subtitulo: { textAlign: 'center', color: cores.textoSuave, marginBottom: 20, marginTop: 4 },
    label: { fontSize: 14, marginTop: 12, marginBottom: 4, color: cores.texto },
    input: {
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 10,
      padding: 12,
      backgroundColor: cores.input,
      color: cores.texto,
      fontSize: 16,
    },
    erro: { color: cores.erro, marginTop: 10 },
    link: {
      textAlign: 'center',
      color: cores.primariaTexto,
      marginTop: 18,
      textDecorationLine: 'underline',
    },
  });
