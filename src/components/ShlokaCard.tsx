import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../i18n';
import { useAppStore } from '../store/useAppStore';
import { devaNudge, fonts, useTheme } from '../theme';
import type { Shloka } from '../types';

export function ShlokaCard({ shloka, onPress }: { shloka: Shloka; onPress: () => void }) {
  const t = useTheme();
  const { t: tr, n, f } = useI18n();
  const scale = useAppStore((s) => s.fontScale);
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}>
      <View style={styles.tagRow}>
        <View style={[styles.line, { backgroundColor: t.gold }]} />
        <Text style={[devaNudge, { color: t.accent, fontFamily: f.bold, fontSize: 13, lineHeight: 20, includeFontPadding: false }]}>{tr('shloka')} {n(shloka.shlokaNumber)}</Text>
        <View style={[styles.line, { backgroundColor: t.gold }]} />
      </View>
      <Text style={{ color: t.text, fontFamily: fonts.deva, fontSize: 18 * scale, lineHeight: 34 * scale, textAlign: 'center' }}>{shloka.sanskrit}</Text>
    </Pressable>
  );
}

export function ShlokaTile({ chapter, n: num, onPress }: { chapter: number; n: number; onPress: () => void }) {
  const t = useTheme();
  const { n, f } = useI18n();
  const fav = useAppStore((s) => s.bookmarks.includes(`${chapter}-${num}`));
  const read = useAppStore((s) => s.history.some((h) => h.chapter === chapter && h.shloka === num));
  return (
    <View style={styles.tileWrap}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.tile,
          { backgroundColor: fav ? t.accent : t.card, borderColor: fav ? t.accent : read ? t.gold : t.border, borderWidth: read && !fav ? 1.5 : 1, opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Text style={[devaNudge, { color: fav ? '#fff' : t.text, fontFamily: f.bold, fontSize: 18, lineHeight: 26, includeFontPadding: false }]}>{n(num)}</Text>
        {read && <View style={[styles.dot, { backgroundColor: fav ? '#fff' : t.gold }]} />}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, paddingTop: 12, borderRadius: 18, borderWidth: 1, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  dot: { position: 'absolute', top: 7, right: 7, width: 6, height: 6, borderRadius: 3 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  line: { flex: 1, height: 1, opacity: 0.45 },
  tileWrap: { width: '20%', padding: 4 },
  tile: { aspectRatio: 1, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center', elevation: 1 },
});
