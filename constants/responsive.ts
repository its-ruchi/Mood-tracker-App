import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Breakpoints for different screen sizes
export const SCREEN_SIZES = {
  SMALL: width < 380,
  MEDIUM: width >= 380 && width < 500,
  LARGE: width >= 500 && width < 600,
  EXTRA_LARGE: width >= 600,
};

const getResponsiveValue = (small: number, medium: number, large: number, extraLarge: number): number => {
  if (SCREEN_SIZES.SMALL) return small;
  if (SCREEN_SIZES.MEDIUM) return medium;
  if (SCREEN_SIZES.LARGE) return large;
  if (SCREEN_SIZES.EXTRA_LARGE) return extraLarge;
  return medium;
};

export const fontSize = {
  xs: getResponsiveValue(12, 13, 14, 15),
  sm: getResponsiveValue(14, 15, 16, 17),
  base: getResponsiveValue(16, 17, 18, 19),
  lg: getResponsiveValue(18, 19, 20, 22),
  xl: getResponsiveValue(20, 22, 24, 26),
  xxl: getResponsiveValue(24, 26, 28, 32),
  xxxl: getResponsiveValue(28, 32, 36, 40),
};

export const padding = {
  xs: getResponsiveValue(6, 8, 10, 12),
  sm: getResponsiveValue(10, 12, 14, 16),
  md: getResponsiveValue(14, 16, 18, 20),
  lg: getResponsiveValue(18, 20, 22, 24),
  xl: getResponsiveValue(24, 28, 32, 36),
  xxl: getResponsiveValue(32, 40, 48, 56),
  xxxl: getResponsiveValue(40, 48, 56, 72),
};

export const sizes = {
  logoSmall: getResponsiveValue(48, 56, 60, 68),
  logoLarge: getResponsiveValue(120, 140, 160, 180),
  buttonHeight: getResponsiveValue(44, 48, 52, 56),
  buttonWidth: getResponsiveValue(140, 160, 180, 200),
  minEmojiSize: getResponsiveValue(28, 32, 36, 40),
  maxEmojiSize: getResponsiveValue(36, 40, 44, 48),
};

export const borderRadius = {
  sm: getResponsiveValue(8, 10, 12, 14),
  md: getResponsiveValue(10, 12, 14, 16),
  lg: getResponsiveValue(12, 16, 18, 20),
};

export const spacing = {
  xs: getResponsiveValue(6, 8, 10, 12),
  sm: getResponsiveValue(10, 14, 16, 18),
  md: getResponsiveValue(16, 20, 24, 28),
  lg: getResponsiveValue(20, 28, 32, 36),
  xl: getResponsiveValue(28, 36, 40, 48),
};

export const getMaxWidth = () => {
  return SCREEN_SIZES.EXTRA_LARGE ? 600 : '100%';
};

export const getHorizontalPadding = () => {
  return getResponsiveValue(16, 20, 20, 24);
};

export const getVerticalPadding = () => {
  return getResponsiveValue(40, 50, 50, 60);
};

export const getButtonPadding = () => {
  return {
    paddingVertical: getResponsiveValue(14, 16, 16, 18),
    paddingHorizontal: getResponsiveValue(32, 40, 40, 48),
  };
};

export const getLineHeight = (responsiveFontSize: number) => {
  return responsiveFontSize * 1.5;
};

export const responsive = {
  fontSize,
  padding,
  sizes,
  borderRadius,
  spacing,
};

export default responsive;
