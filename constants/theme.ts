/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#9C27B0'; // Purple
const tintColorDark = '#9C27B0'; // Purple

export const Colors = {
  light: {
    text: '#ECEDEE',
    background: '#151718', // Dark background
    tint: tintColorLight,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorLight,
    purple: '#9C27B0',
    purpleDark: '#7B1FA2',
    purpleLight: '#BA68C8',
    button: '#9C27B0',
    buttonPressed: '#7B1FA2',
    card: '#1E1E1E',
    cardDark: '#2A2A2A',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718', // Dark background
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    purple: '#9C27B0',
    purpleDark: '#7B1FA2',
    purpleLight: '#BA68C8',
    button: '#9C27B0',
    buttonPressed: '#7B1FA2',
    card: '#1E1E1E',
    cardDark: '#2A2A2A',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** Source Serif Pro */
    serif: 'Source Serif Pro',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'Source Serif Pro',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "'Source Serif Pro', Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
