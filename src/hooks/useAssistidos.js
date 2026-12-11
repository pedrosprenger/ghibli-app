import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import {
  observarAssistidos,
  marcarAssistido,
  desmarcarAssistido,
} from '../services/firestoreService';
import { useAuth } from './useAuth';

// Hook customizado: histórico de filmes assistidos, sincronizado com o Firestore.
export function useAssistidos() {
  const { user } = useAuth();
  const [assistidos, setAssistidos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (!user) {
      setAssistidos([]);
      setCarregando(false);
      return undefined;
    }

    setCarregando(true);
    const cancelar = observarAssistidos(
      user.uid,
      (lista) => {
        setAssistidos(lista);
        setCarregando(false);
      },
      () => {
        setErro('Não foi possível carregar seu histórico.');
        setCarregando(false);
      }
    );
    return cancelar;
  }, [user]);

  const ehAssistido = (filmeId) => assistidos.some((f) => f.id === filmeId);

  const alternarAssistido = async (filme) => {
    if (!user) return;
    try {
      if (ehAssistido(filme.id)) {
        await desmarcarAssistido(user.uid, filme.id);
      } else {
        await marcarAssistido(user.uid, filme);
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar. Verifique sua conexão.');
    }
  };

  return { assistidos, carregando, erro, ehAssistido, alternarAssistido };
}
