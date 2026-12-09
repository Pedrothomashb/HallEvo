import { Platform } from 'react-native';

export const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export const COLORS = {
  bg: '#000000',
  panel: '#0B0D10',
  steel: '#6E6E6E',
  steelLight: '#9A9A9A',
  steelDark: '#3A3A3A',
  text: '#E8EEF4',
  textDim: '#6C7A88',
  blue: '#3FB0F5',
  blueDeep: '#1F3F86',
  red: '#FF3B2F',
  amber: '#FFB547',
};

export const TONES = {
  blue: { core: '#C8ECFF', bright: '#3FB0F5', mid: '#1666A8', deep: '#061C33', ui: '#3FB0F5' },
  red: { core: '#FFD0C8', bright: '#FF3B2F', mid: '#A50F0A', deep: '#2A0302', ui: '#FF3B2F' },
};
