import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { buscarFilmes } from '../services/filmesApi';

const CHAVE_CACHE = '@ghibli:filmes';
const MSG_ERRO = 'Não foi possível carregar os filmes. Verifique sua conexão.';

// Hook customizado: carrega os filmes da API e controla loading/erro com useState.
// Se a internet falhar, usa a última lista salva no aparelho (cache offline).
export function useFilmes() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true); // carregamento inicial (tela cheia)
  const [atualizando, setAtualizando] = useState(false); // "puxar para atualizar"
  const [erro, setErro] = useState(null);
  const [offline, setOffline] = useState(false);

  const carregar = useCallback(async (puxando) => {
    if (puxando) setAtualizando(true);
    else setCarregando(true);
    setErro(null);

    try {
      const dados = await buscarFilmes();
      setFilmes(dados);
      setOffline(false);
      AsyncStorage.setItem(CHAVE_CACHE, JSON.stringify(dados)).catch(() => {});
    } catch (e) {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE_CACHE);
        if (salvo) {
          setFilmes(JSON.parse(salvo));
          setOffline(true);
        } else {
          setErro(MSG_ERRO);
        }
      } catch (e2) {
        setErro(MSG_ERRO);
      }
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    carregar(false);
  }, [carregar]);

  const recarregar = useCallback(() => carregar(false), [carregar]);
  const atualizar = useCallback(() => carregar(true), [carregar]);

  return { filmes, carregando, atualizando, erro, offline, recarregar, atualizar };
}
