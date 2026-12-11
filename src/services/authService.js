import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

// Traduz os códigos de erro do Firebase para mensagens amigáveis.
export function traduzirErro(error) {
  const mensagens = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/missing-password': 'Digite a senha.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/user-not-found': 'Usuário não encontrado.',
    'auth/wrong-password': 'Senha incorreta.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
    'auth/network-request-failed': 'Sem conexão com a internet.',
  };
  return mensagens[error?.code] || 'Ocorreu um erro. Tente novamente.';
}

export async function registrar({ nome, email, senha }) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), senha);
  await updateProfile(cred.user, { displayName: nome.trim() });

  // Cria o documento de perfil do usuário no Firestore
  await setDoc(doc(db, 'users', cred.user.uid), {
    nome: nome.trim(),
    email: email.trim(),
    bio: '',
    criadoEm: serverTimestamp(),
  });

  return cred.user;
}

export async function entrar({ email, senha }) {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), senha);
  return cred.user;
}

export function sair() {
  return signOut(auth);
}

export function recuperarSenha(email) {
  return sendPasswordResetEmail(auth, email.trim());
}
