import { SYMBOLS } from './game';

export const SYMBOL_IMAGES: Record<(typeof SYMBOLS)[number]['id'], any> = {
  caixao: require('../../assets/images/caixao/android-chrome-192x192.png'),
  caveira: require('../../assets/images/caveira/android-chrome-192x192.png'),
  morcego: require('../../assets/images/morcego/android-chrome-192x192.png'),
  vela: require('../../assets/images/vela/android-chrome-192x192.png'),
  vinho: require('../../assets/images/vinho/android-chrome-192x192.png'),
};
