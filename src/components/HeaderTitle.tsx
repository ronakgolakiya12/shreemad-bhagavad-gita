import { Text } from 'react-native';
import { useI18n } from '../i18n';
import { devaNudge, fonts, useTheme } from '../theme';

/** Navigation header title with the Devanagari/Gujarati optical-centre nudge so it lines up with the back arrow. */
export function HeaderTitle({ children }: { children?: string }) {
  const t = useTheme();
  const { f } = useI18n();
  return <Text numberOfLines={1} style={[devaNudge, { color: t.text, fontFamily: /[\u0900-\u097F]/.test(children ?? '') ? fonts.devaBold : f.bold, fontSize: 18, lineHeight: 26, includeFontPadding: false }]}>{children}</Text>;
}
