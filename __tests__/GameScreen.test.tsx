import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import GameScreen from '../src/screens/GameScreen';

// Define o mock globalmente e força a tipagem
global.fetch = jest.fn();

// Mock do AssetsContext
jest.mock('../src/context/AssetsContext', () => ({
  useGameAssets: () => ({
    caixao: {},
    caveira: {},
    morcego: {},
    vela: {},
    vinho: {},
  }),
}));

describe('GameScreen Logic', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it('deve contabilizar vitória horizontal corretamente', async () => {
    // 1. Mock do Login
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () => Promise.resolve({id: '123', balance: 1000}),
    });

    const {getByText} = render(<GameScreen />);

    // 2. Fazer Login
    const loginBtn = getByText('ENTRAR COM GOOGLE');
    fireEvent.press(loginBtn);

    await waitFor(() => getByText(/1000/));

    // 3. Mock da Vitória Horizontal
    (fetch as jest.Mock).mockResolvedValueOnce({
      json: () =>
        Promise.resolve({
          matrix: ['caixao', 'caixao', 'caixao'],
          winAmount: 500,
          newBalance: 1400,
        }),
    });

    // 4. Girar
    const spinBtn = getByText('GIRAR');
    fireEvent.press(spinBtn);

    // 5. Verificar (com timeout extendido para animação)
    await waitFor(
      () => {
        expect(getByText(/1400/)).toBeTruthy();
      },
      {timeout: 4000}
    );
  });
});
