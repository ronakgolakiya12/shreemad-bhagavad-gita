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

export function ShlokaTile({ n: num, onPress }: { n: number; onPress: () => void }) {
  const t = useTheme();
  const { n, f } = useI18n();
  return (
    <View style={styles.tileWrap}>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.tile, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.8 : 1 }]}>
        <Text style={[devaNudge, { color: t.accent, fontFamily: f.bold, fontSize: 20, lineHeight: 28, includeFontPadding: false }]}>{n(num)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, paddingTop: 12, borderRadius: 18, borderWidth: 1, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  line: { flex: 1, height: 1, opacity: 0.45 },
  tileWrap: { width: '25%', padding: 4 },
  tile: { aspectRatio: 1, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', elevation: 1 },
});
