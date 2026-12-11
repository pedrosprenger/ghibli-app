import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import {
  observarFavoritos,
  adicionarFavorito,
  removerFavorito,
  atualizarNotaFavorito,
} from '../services/firestoreService';
import { useAuth } from './useAuth';

const MSG_ERRO = 'Não foi possível salvar. Verifique sua conexão.';

// Hook customizado: favoritos (e notas pessoais) sincronizados em tempo real com o Firestore.
export function useFavoritos() {
  const { user } = useAuth();
  const [favoritos, setFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (!user) {
      setFavoritos([]);
      setCarregando(false);
      return undefined;
    }

    setCarregando(true);
    const cancelar = observarFavoritos(
      user.uid,
      (lista) => {
        setFavoritos(lista);
        setCarregando(false);
      },
      () => {
        setErro('Não foi possível carregar seus favoritos.');
        setCarregando(false);
      }
    );
    return cancelar;
  }, [user]);

  const ehFavorito = (filmeId) => favoritos.some((f) => f.id === filmeId);

  const notaDe = (filmeId) => {
    const fav = favoritos.find((f) => f.id === filmeId);
    return fav && fav.nota ? fav.nota : 0;
  };

  const alternarFavorito = async (filme) => {
    if (!user) return;
    try {
      if (ehFavorito(filme.id)) {
        await removerFavorito(user.uid, filme.id);
      } else {
        await adicionarFavorito(user.uid, filme);
      }
    } catch (e) {
      Alert.alert('Erro', MSG_ERRO);
    }
  };

  const avaliar = async (filmeId, nota) => {
    if (!user) return;
    try {
      await atualizarNotaFavorito(user.uid, filmeId, nota);
    } catch (e) {
      Alert.alert('Erro', MSG_ERRO);
    }
  };

  return { favoritos, carregando, erro, ehFavorito, notaDe, alternarFavorito, avaliar };
}
