import { Platform, useColorScheme } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export const palette = { saffron: '#E89B32', navy: '#172747', cream: '#FFF8E9', gold: '#D4AF37', white: '#FFFFFF' };

const light = { bg: palette.cream, card: palette.white, text: palette.navy, sub: '#5b6785', accent: palette.saffron, gold: palette.gold, border: '#eadfc4', shadow: '#000', dark: false };
const dark = { bg: '#0e1830', card: palette.navy, text: palette.cream, sub: '#a9b3cc', accent: palette.saffron, gold: palette.gold, border: '#2b3d68', shadow: '#000', dark: true };
export type Theme = typeof light;

export const fonts = { deva: 'NotoSerifDevanagari_400Regular', devaBold: 'NotoSerifDevanagari_700Bold', guj: 'NotoSansGujarati_400Regular', gujBold: 'NotoSansGujarati_700Bold', latin: 'Outfit_400Regular', latinMed: 'Outfit_500Medium', latinBold: 'Outfit_600SemiBold', hi: 'Mukta_400Regular', hiBold: 'Mukta_600SemiBold', gu2: 'HindVadodara_400Regular', gu2Bold: 'HindVadodara_600SemiBold' };

export function useTheme(): Theme {
  const mode = useAppStore((s) => s.themeMode);
  const sys = useColorScheme();
  return (mode === 'system' ? sys : mode) === 'dark' ? dark : light;
}

/** Devanagari digits sit high in their line box on web; nudge them down to optically centre inside badges. */
export const devaNudge = { marginTop: 0 };
