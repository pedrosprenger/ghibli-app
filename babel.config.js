module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // O plugin do reanimated precisa ser o ULTIMO da lista
    plugins: ['react-native-reanimated/plugin'],
  };
};
