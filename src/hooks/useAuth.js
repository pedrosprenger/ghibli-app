import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

const AuthContext = createContext({ user: null, carregando: true });

// Provider: guarda o usuário logado e avisa quando a sessão muda.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (usuario) => {
      setUser(usuario);
      setCarregando(false);
    });
    return cancelar;
  }, []);

  return (
    <AuthContext.Provider value={{ user, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook customizado #1: acesso ao usuário autenticado em qualquer tela.
export function useAuth() {
  return useContext(AuthContext);
}
