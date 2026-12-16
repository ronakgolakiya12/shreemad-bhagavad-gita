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
      <Text style={[styles.tag, { color: t.accent, fontFamily: fonts.devaBold }]}>श्लोक {deva(shloka.shlokaNumber)}</Text>
      <Text style={{ color: t.text, fontFamily: fonts.deva, fontSize: 18 * scale, lineHeight: 34 * scale, textAlign: 'center' }}>{shloka.sanskrit}</Text>
    </Pressable>
  );
}

export function ShlokaListItem({ n, onPress }: { n: number; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}>
      <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 18, lineHeight: 32 }}>श्लोक {deva(n)}</Text>
      <Text style={{ color: t.gold, fontSize: 20 }}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, borderRadius: 18, borderWidth: 1, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  tag: { fontSize: 14, lineHeight: 24, textAlign: 'center', marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 14, borderWidth: 1, marginBottom: 8 },
});
