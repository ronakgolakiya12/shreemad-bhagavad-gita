import { StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';

type Props = { title: string; text: string; kind: 'deva' | 'guj' | 'latin'; center?: boolean; emptyNote?: string; hero?: boolean };

/** One language block. `hero` = the featured Sanskrit card (navy + gold). */
export function LanguageSection({ title, text, kind, emptyNote, hero }: Props) {
  const t = useTheme();
  const scale = useAppStore((s) => s.fontScale);
  const family = kind === 'deva' ? fonts.deva : kind === 'guj' ? fonts.guj : undefined;
  const size = (hero ? 22 : 16) * scale;
  const fg = hero ? '#FFF8E9' : t.text;
  const paragraphs = text ? text.split('\n\n') : [];
  return (
    <View style={[styles.box, hero ? { backgroundColor: '#172747', borderColor: t.gold, borderWidth: 1.5 } : { backgroundColor: t.card, borderColor: t.border, borderWidth: 1 }]}>
      {!hero && <View style={[styles.bar, { backgroundColor: t.accent }]} />}
      <Text style={[styles.title, { color: hero ? t.gold : t.accent, fontFamily: fonts.devaBold, textAlign: hero ? 'center' : 'left' }]}>{title}</Text>
      {paragraphs.length ? (
        paragraphs.map((p, i) => (
          <Text key={i} selectable style={{ color: i > 0 && !hero ? t.sub : fg, fontFamily: family, fontSize: size * (i > 0 ? 0.94 : 1), lineHeight: size * (hero ? 1.75 : kind === 'latin' ? 1.55 : 1.85), textAlign: hero ? 'center' : 'left', marginTop: i ? 10 : 0, fontWeight: !hero && i === 0 && kind === 'latin' ? '600' : undefined }}>
            {p}
          </Text>
        ))
      ) : (
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 14 }}>{emptyNote ?? '—'}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 20, padding: 20, paddingLeft: 24, marginBottom: 14, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  bar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 5 },
  title: { fontSize: 15, lineHeight: 26, letterSpacing: 0.3, marginBottom: 8 },
});
