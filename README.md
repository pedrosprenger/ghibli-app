# Ghibli App

Aplicativo mobile feito em React Native (Expo) que mostra os filmes do Studio Ghibli.
O usuário cria uma conta, vê a lista de filmes, favorita, dá nota, marca os que já assistiu e edita o próprio perfil.

**Aluno:** Pedro Henrique Sprenger do Nascimento

**Link do repositório:** https://github.com/pedrosprenger/ghibli-app

## Tecnologias

- React Native com Expo
- React Navigation (Stack e Drawer)
- Firebase Authentication (login com e-mail e senha)
- Firebase Firestore (guarda perfil, favoritos e assistidos)
- API pública do Studio Ghibli: https://ghibliapi.vercel.app/films

## O que o app faz

- **Login e cadastro:** cria conta, entra, sai e recupera a senha.
- **Início (Dashboard):** lista os filmes da API, com busca, filtros (todos, favoritos, assistidos) e ordenação (título, ano, nota).
- **Detalhes:** mostra as informações do filme, permite favoritar, marcar como assistido e dar uma nota de 0 a 5 estrelas.
- **Favoritos:** lista os filmes favoritados.
- **Histórico:** lista os filmes assistidos.
- **Perfil:** edita nome e bio, mostra estatísticas (favoritos, assistidos, horas e nota média) e troca o tema claro/escuro.
- **Menu lateral (Drawer):** Início, Favoritos, Histórico, Perfil, tema e Sair.
- **Loading:** aparece um `ActivityIndicator` enquanto carrega filmes, favoritos e perfil.
- **Extras:** puxar para atualizar a lista e cache offline (se ficar sem internet, mostra a última lista salva).

## Requisitos do trabalho

| Requisito | Onde está |
|---|---|
| useState e useEffect | em todas as telas e nos hooks |
| Hooks customizados | `src/hooks` (useAuth, useFilmes, useFavoritos, useAssistidos, useTema) |
| Sem classes | só componentes funcionais |
| Stack e Drawer | `src/navigation` |
| Loading com useState | `Carregando.js` e as telas |
| Login/Registro, Dashboard, Detalhes e Perfil | `src/screens` |
| API pública em lista | `src/services/filmesApi.js` e `DashboardScreen.js` |
| Firebase Authentication | `src/services/authService.js` |
| Firestore | `src/services/firestoreService.js` |

## Funcionalidades extras

- **Nota pessoal (0 a 5 estrelas)** em cada filme favorito, salva no Firestore.
- **Histórico de filmes assistidos** (botão "Marcar assistido" nos detalhes + tela "Histórico").
- **Estatísticas no Perfil**: total de favoritos, assistidos, horas assistidas e nota média.
- **Ordenação** da lista por título, ano ou nota, e filtro Todos / Favoritos / Assistidos.
- **Puxar para atualizar** (pull to refresh) na lista de filmes.
- **Cache offline**: se a internet falhar, o app mostra a última lista de filmes salva no aparelho.
- **Tema claro/escuro**, lembrado ao reabrir o app (Perfil ou menu lateral).
- **Validação no cadastro**: e-mail válido, senha com mínimo de 6 caracteres e confirmação de senha.

## Estrutura de pastas

```
App.js
firebaseConfig.js
src/
  components/
  screens/
  navigation/
  services/
  hooks/
  theme.js
```

## Como rodar o projeto

Precisa ter o [Node.js](https://nodejs.org) instalado e o app **Expo Go** no celular.

1. Baixe o projeto e abra a pasta no terminal.
2. Instale as dependências:

```
npm install
```

3. Rode o projeto:

```
npx expo start
```

4. Escaneie o QR Code com o Expo Go (celular e computador na mesma rede Wi-Fi).


## Como rodar o projeto

Precisa ter o [Node.js](https://nodejs.org) instalado e o app **Expo Go** no celular.

1. Baixe o projeto e abra a pasta no terminal.
2. Instale as dependências:

```
npm install
```

3. Rode o projeto:

```
npx expo start
```

4. Escaneie o QR Code com o Expo Go (celular e computador na mesma rede Wi-Fi).




## Firebase

O Firebase já está configurado no arquivo `firebaseConfig.js`, então **não é necessário criar nenhum projeto** para testar o app. Basta seguir os passos de "Como rodar o projeto".

Caso queira usar um projeto Firebase próprio:

1. Crie um projeto em [https://console.firebase.google.com](https://console.firebase.google.com)
2. Em **Authentication**, ative o método **E-mail/senha**.
3. Em **Firestore Database**, crie o banco e, na aba **Regras**, cole:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

4. Adicione um app **Web** no projeto e copie as chaves (`firebaseConfig`).
5. Cole as chaves no arquivo `firebaseConfig.js`.
