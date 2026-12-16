import { StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';

type Props = { title: string; text: string; kind: 'deva' | 'guj' | 'latin'; center?: boolean; emptyNote?: string };

export function LanguageSection({ title, text, kind, center, emptyNote }: Props) {
  const t = useTheme();
  const scale = useAppStore((s) => s.fontScale);
  const family = kind === 'deva' ? fonts.deva : kind === 'guj' ? fonts.guj : undefined;
  const size = (center ? 20 : 16) * scale;
  return (
    <View style={[styles.box, { backgroundColor: t.card, borderColor: t.border }]}>
      <Text style={[styles.title, { color: t.accent, fontFamily: fonts.devaBold }]}>{title}</Text>
      <View style={[styles.rule, { backgroundColor: t.gold }]} />
      {text ? (
        <Text selectable style={{ color: t.text, fontFamily: family, fontSize: size, lineHeight: size * (kind === 'latin' ? 1.55 : 1.9), textAlign: center ? 'center' : 'left' }}>{text}</Text>
      ) : (
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 14 }}>{emptyNote ?? '—'}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 18, borderWidth: 1, padding: 18, marginBottom: 14 },
  title: { fontSize: 16, lineHeight: 28 },
  rule: { height: 2, width: 36, borderRadius: 1, marginVertical: 8 },
});
