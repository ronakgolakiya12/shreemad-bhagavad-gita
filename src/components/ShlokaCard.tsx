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

export function ShlokaTile({ n, onPress }: { n: number; onPress: () => void }) {
  const t = useTheme();
  return (
    <View style={styles.tileWrap}>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.tile, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.8 : 1 }]}>
        <Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 20, lineHeight: 32 }}>{deva(n)}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, paddingTop: 12, borderRadius: 18, borderWidth: 1, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  line: { flex: 1, height: 1, opacity: 0.45 },
  tag: { fontSize: 13, lineHeight: 24 },
  tileWrap: { width: '25%', padding: 4 },
  tile: { aspectRatio: 1, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', elevation: 1 },
});
