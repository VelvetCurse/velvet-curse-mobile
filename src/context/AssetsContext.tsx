import { SkImage, useImage } from '@shopify/react-native-skia';
import React, { createContext, ReactNode, useContext } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SYMBOL_IMAGES } from '../constants/assets';

// Extrai as chaves do objeto de imagens (caixao, caveira, etc)
const assetKeys = Object.keys(SYMBOL_IMAGES) as (keyof typeof SYMBOL_IMAGES)[];

type LoadedAssets = Record<keyof typeof SYMBOL_IMAGES, SkImage>;

const AssetsContext = createContext<LoadedAssets | null>(null);

export const AssetsProvider = ({ children }: { children: ReactNode }) => {
  // --- LOAD AUTOMÁTICO ---
  // Objeto temporário para guardar as imagens
  const loadedAssets: Partial<LoadedAssets> = {};
  let allLoaded = true;

  // Como assetKeys é constante, podemos chamar hooks dentro do map.
  // Isso funciona no React Native desde que o array não mude de tamanho.
  assetKeys.forEach(key => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const image = useImage(SYMBOL_IMAGES[key]);

    if (image) {
      loadedAssets[key] = image;
    } else {
      allLoaded = false;
    }
  });

  if (!allLoaded) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#d32f2f" />
      </View>
    );
  }

  return (
    // O "as LoadedAssets" garante ao TS que não é null nem parcial
    <AssetsContext.Provider value={loadedAssets as LoadedAssets}>
      {children}
    </AssetsContext.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

// Hook para usar nos componentes
export const useGameAssets = () => {
  const context = useContext(AssetsContext);
  if (!context) {
    throw new Error('useGameAssets must be used within an AssetsProvider');
  }
  return context;
};
