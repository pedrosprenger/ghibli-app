// Corrige o erro "Component auth has not been registered yet" do Firebase no Expo,
// sem afetar o resto do app.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// O Firebase usa arquivos .cjs
config.resolver.sourceExts.push('cjs');

// Desliga o "package exports" SÓ para o Firebase (o React Native precisa dele ligado).
const resolverOriginal = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const ehFirebase =
    moduleName === 'firebase' ||
    moduleName.startsWith('firebase/') ||
    moduleName.startsWith('@firebase/');

  const contextoFinal = ehFirebase
    ? { ...context, unstable_enablePackageExports: false }
    : context;

  if (resolverOriginal) {
    return resolverOriginal(contextoFinal, moduleName, platform);
  }
  return contextoFinal.resolveRequest(contextoFinal, moduleName, platform);
};

module.exports = config;
