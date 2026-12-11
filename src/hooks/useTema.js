import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { temaClaro, temaEscuro } from '../theme';

const CHAVE = '@ghibli:tema';

const TemaContext = createContext({
  cores: temaClaro,
  escuro: false,
  alternarTema: () => {},
});

// Provider: guarda o tema escolhido (e lembra dele ao reabrir o app).
export function TemaProvider({ children }) {
  const [escuro, setEscuro] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE)
      .then((valor) => {
        if (valor === 'escuro') setEscuro(true);
      })
      .catch(() => {});
  }, []);

  const value = useMemo(() => {
    const alternarTema = () => {
      const novo = !escuro;
      setEscuro(novo);
      AsyncStorage.setItem(CHAVE, novo ? 'escuro' : 'claro').catch(() => {});
    };
    return { cores: escuro ? temaEscuro : temaClaro, escuro, alternarTema };
  }, [escuro]);

  return <TemaContext.Provider value={value}>{children}</TemaContext.Provider>;
}

// Hook customizado #4: cores atuais + função para trocar o tema.
export function useTema() {
  return useContext(TemaContext);
}
