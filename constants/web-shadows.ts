import { Platform } from 'react-native';

const hexToRgb = (hex: string) => {
  const h = hex.replace('#', '').trim();
  const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
};

export const boxShadow = (
  color = '#000',
  offsetX = 0,
  offsetY = 2,
  blur = 4,
  opacity = 0.3
) => {
  if (Platform.OS !== 'web') return {};
  const rgb = hexToRgb(color);
  return {
    boxShadow: `${offsetX}px ${offsetY}px ${blur}px rgba(${rgb}, ${opacity})`,
  };
};

export default boxShadow;
