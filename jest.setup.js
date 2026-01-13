/* eslint-disable no-undef */
import 'react-native-reanimated/mock';

// 1. Mock do Google Sign-In
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn(() => Promise.resolve(true)),
    signIn: jest.fn(() =>
      Promise.resolve({
        type: 'success',
        data: {idToken: 'test-token', user: {email: 'goth@test.com'}},
      })
    ),
  },
}));

// 2. Mock do Skia (Canvas)
// O Jest não desenha pixels. Vamos transformar o Canvas e o Image em Views simples
// para podermos verificar se os componentes filhos (GothicReel) estão lá.
jest.mock('@shopify/react-native-skia', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {
    Canvas: ({children, style}) =>
      React.createElement(View, {style, testID: 'skia-canvas'}, children),
    Group: ({children}) => React.createElement(View, {}, children),
    Image: () => React.createElement(View, {testID: 'skia-image'}),
    Blur: () => React.createElement(View, {}),
    useImage: () => ({}), // Retorna objeto vazio simulando imagem carregada
    SkImage: {},
  };
});

// 3. Mock das variáveis de ambiente
jest.mock(
  '@env',
  () => ({
    API_URL: 'http://localhost:3000',
    GOOGLE_WEB_CLIENT_ID: 'mock-client-id',
  }),
  {virtual: true}
);

// 4. Mock do AssetsContext (para não precisar carregar imagens reais no teste)
// Vamos criar um mock manual no próprio arquivo de teste ou aqui se for global
