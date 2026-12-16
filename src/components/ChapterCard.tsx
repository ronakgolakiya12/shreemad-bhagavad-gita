import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../i18n';
import { devaNudge, fonts, useTheme } from '../theme';
import type { ChapterMeta } from '../types';
import { Mandala } from './Mandala';

export function ChapterCard({ chapter, onPress }: { chapter: ChapterMeta; onPress: () => void }) {
  const t = useTheme();
  const { t: tr, n, f } = useI18n();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}>
      <View style={styles.mandala}><Mandala size={130} opacity={t.dark ? 0.18 : 0.14} /></View>
      <View style={[styles.badge, { borderColor: t.gold }]}>
        <Text style={[styles.num, devaNudge, { color: t.accent, fontFamily: f.bold }]}>{n(chapter.chapterNumber)}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.name, { color: t.text, fontFamily: fonts.devaBold }]}>{chapter.chapterNameSanskrit}</Text>
        <Text style={[styles.count, { color: t.sub, fontFamily: f.reg }]}>{tr('totalShlokas')}: {n(chapter.totalShlokas)}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={t.gold} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 18, borderWidth: 1, marginBottom: 12, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  mandala: { position: 'absolute', right: -30, top: -25 },
  badge: { width: 48, height: 48, borderRadius: 24, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  num: { fontSize: 20, lineHeight: 28, textAlign: 'center', includeFontPadding: false },
  name: { fontSize: 19, lineHeight: 32 },
  count: { fontSize: 14, lineHeight: 24 },
});
