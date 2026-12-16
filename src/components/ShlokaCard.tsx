import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import type { Shloka } from '../types';
import { deva } from '../utils/data';

export function ShlokaCard({ shloka, onPress }: { shloka: Shloka; onPress: () => void }) {
  const t = useTheme();
  const scale = useAppStore((s) => s.fontScale);
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}>
      <View style={styles.tagRow}>
        <View style={[styles.line, { backgroundColor: t.gold }]} />
        <Text style={[styles.tag, { color: t.accent, fontFamily: fonts.devaBold }]}>श्लोक {deva(shloka.shlokaNumber)}</Text>
        <View style={[styles.line, { backgroundColor: t.gold }]} />
      </View>
      <Text style={{ color: t.text, fontFamily: fonts.deva, fontSize: 18 * scale, lineHeight: 34 * scale, textAlign: 'center' }}>{shloka.sanskrit}</Text>
    </Pressable>
  );
}

export function ShlokaListItem({ n, onPress }: { n: number; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}>
      <View style={[styles.badge, { borderColor: t.gold }]}><Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 15, lineHeight: 24 }}>{deva(n)}</Text></View>
      <Text style={{ flex: 1, color: t.text, fontFamily: fonts.devaBold, fontSize: 17, lineHeight: 28 }}>श्लोक {deva(n)}</Text>
      <Text style={{ color: t.gold, fontSize: 22, lineHeight: 26 }}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, paddingTop: 12, borderRadius: 18, borderWidth: 1, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  line: { flex: 1, height: 1, opacity: 0.45 },
  tag: { fontSize: 13, lineHeight: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, marginBottom: 8 },
  badge: { width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
