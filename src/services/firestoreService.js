import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../firebaseConfig';

// ---------------- PERFIL: users/{uid} ----------------

export async function buscarPerfil(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

export async function salvarPerfil(uid, dados) {
  // setDoc com merge cria o documento se ele ainda não existir
  await setDoc(
    doc(db, 'users', uid),
    { ...dados, atualizadoEm: serverTimestamp() },
    { merge: true }
  );
}

// Escuta uma subcoleção em tempo real. Retorna a função para cancelar a escuta.
function observarColecao(uid, nome, onDados, onErro) {
  return onSnapshot(
    collection(db, 'users', uid, nome),
    (snap) => onDados(snap.docs.map((d) => d.data())),
    onErro
  );
}

// ---------------- FAVORITOS: users/{uid}/favoritos/{filmeId} ----------------

export async function adicionarFavorito(uid, filme) {
  await setDoc(doc(db, 'users', uid, 'favoritos', filme.id), {
    id: filme.id,
    title: filme.title,
    image: filme.image,
    release_date: filme.release_date,
    rt_score: filme.rt_score,
    nota: 0,
    adicionadoEm: serverTimestamp(),
  });
}

export async function removerFavorito(uid, filmeId) {
  await deleteDoc(doc(db, 'users', uid, 'favoritos', filmeId));
}

// Nota pessoal (0 a 5) dada pelo usuário a um filme favorito.
export async function atualizarNotaFavorito(uid, filmeId, nota) {
  await updateDoc(doc(db, 'users', uid, 'favoritos', filmeId), { nota });
}

export function observarFavoritos(uid, onDados, onErro) {
  return observarColecao(uid, 'favoritos', onDados, onErro);
}

// ---------------- ASSISTIDOS: users/{uid}/assistidos/{filmeId} ----------------

export async function marcarAssistido(uid, filme) {
  await setDoc(doc(db, 'users', uid, 'assistidos', filme.id), {
    id: filme.id,
    title: filme.title,
    image: filme.image,
    release_date: filme.release_date,
    rt_score: filme.rt_score,
    running_time: Number(filme.running_time) || 0,
    assistidoEm: serverTimestamp(),
  });
}

export async function desmarcarAssistido(uid, filmeId) {
  await deleteDoc(doc(db, 'users', uid, 'assistidos', filmeId));
}

export function observarAssistidos(uid, onDados, onErro) {
  return observarColecao(uid, 'assistidos', onDados, onErro);
}
