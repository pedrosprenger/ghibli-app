// API pública do Studio Ghibli (sem chave): https://ghibliapi.vercel.app
const BASE_URL = 'https://ghibliapi.vercel.app';

export async function buscarFilmes() {
  const resposta = await fetch(`${BASE_URL}/films`);
  if (!resposta.ok) {
    throw new Error(`Falha ao carregar filmes (HTTP ${resposta.status})`);
  }
  return resposta.json();
}
