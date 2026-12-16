import { Ionicons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import type { ThemeMode } from '../types';
import { deva } from '../utils/data';

const MODES: { key: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'system', label: 'सिस्टम', icon: 'phone-portrait-outline' },
  { key: 'light', label: 'लाइट', icon: 'sunny-outline' },
  { key: 'dark', label: 'डार्क', icon: 'moon-outline' },
];

export default function SettingsScreen() {
  const t = useTheme();
  const { themeMode, setThemeMode, fontScale, setFontScale, bookmarks, history, clearHistory, clearBookmarks } = useAppStore();
  const [confirm, setConfirm] = useState<'h' | 'b' | null>(null);

  const Card = ({ title, icon, children }: { title: string; icon: keyof typeof Ionicons.glyphMap; children: ReactNode }) => (
    <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
      <View style={styles.cardHead}>
        <View style={[styles.cardIcon, { backgroundColor: 'rgba(232,155,50,0.15)' }]}><Ionicons name={icon} size={18} color={t.accent} /></View>
        <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 16, lineHeight: 28 }}>{title}</Text>
      </View>
      {children}
    </View>
  );

  const danger = (id: 'h' | 'b', label: string, count: number, run: () => void) => {
    const armed = confirm === id;
    return (
      <Pressable
        disabled={count === 0}
        onPress={() => { if (armed) { run(); setConfirm(null); } else { setConfirm(id); setTimeout(() => setConfirm(null), 3000); } }}
        style={[styles.row, { borderColor: armed ? '#c0392b' : t.border, opacity: count === 0 ? 0.45 : 1 }]}
      >
        <Text style={{ flex: 1, color: armed ? '#c0392b' : t.text, fontFamily: fonts.deva, fontSize: 15, lineHeight: 26 }}>{armed ? 'पक्का? दोबारा दबाएँ' : label}</Text>
        <Text style={{ color: t.sub, fontFamily: fonts.deva, lineHeight: 26 }}>{deva(count)}</Text>
      </Pressable>
    );
  };

  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={styles.body}>
      <Card title="थीम" icon="color-palette-outline">
        <View style={[styles.seg, { backgroundColor: t.dark ? 'rgba(255,255,255,0.06)' : 'rgba(23,39,71,0.06)' }]}>
          {MODES.map((m) => {
            const on = themeMode === m.key;
            return (
              <Pressable key={m.key} onPress={() => setThemeMode(m.key)} style={[styles.segItem, on && { backgroundColor: t.accent }]}>
                <Ionicons name={m.icon} size={18} color={on ? '#fff' : t.sub} />
                <Text style={{ color: on ? '#fff' : t.sub, fontFamily: fonts.devaBold, fontSize: 13, lineHeight: 22 }}>{m.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title="अक्षर आकार" icon="text-outline">
        <View style={styles.sizeRow}>
          <Pressable onPress={() => setFontScale(fontScale - 0.1)} style={[styles.round, { borderColor: t.border }]}><Ionicons name="remove" size={20} color={t.text} /></Pressable>
          <View style={[styles.track, { backgroundColor: t.border }]}>
            <View style={[styles.fill, { backgroundColor: t.accent, width: `${((fontScale - 0.8) / 0.8) * 100}%` }]} />
          </View>
          <Pressable onPress={() => setFontScale(fontScale + 0.1)} style={[styles.round, { borderColor: t.border }]}><Ionicons name="add" size={20} color={t.text} /></Pressable>
        </View>
        <Text style={{ color: t.sub, fontFamily: fonts.deva, textAlign: 'center', fontSize: 12, lineHeight: 22, marginTop: 4 }}>{Math.round(fontScale * 100)}%{fontScale !== 1 ? '  ·  ' : ''}</Text>
        {fontScale !== 1 && <Pressable onPress={() => setFontScale(1)}><Text style={{ color: t.accent, fontFamily: fonts.devaBold, textAlign: 'center', fontSize: 13, lineHeight: 22 }}>सामान्य करें</Text></Pressable>}
        <View style={[styles.preview, { backgroundColor: '#172747', borderColor: t.gold }]}>
          <Text style={{ color: '#FFF8E9', fontFamily: fonts.deva, fontSize: 20 * fontScale, lineHeight: 36 * fontScale, textAlign: 'center' }}>कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।</Text>
        </View>
      </Card>

      <Card title="मेरा डेटा" icon="folder-open-outline">
        {danger('b', 'सभी प्रिय श्लोक हटाएँ', bookmarks.length, clearBookmarks)}
        {danger('h', 'पठन इतिहास साफ़ करें', history.length, clearHistory)}
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 12, lineHeight: 22, marginTop: 8 }}>सब कुछ केवल आपके फ़ोन में सहेजा जाता है।</Text>
      </Card>

      <Card title="ऐप के बारे में" icon="information-circle-outline">
        <View style={[styles.badge, { backgroundColor: 'rgba(46,160,67,0.14)' }]}>
          <Ionicons name="airplane-outline" size={16} color="#2ea043" />
          <Text style={{ color: '#2ea043', fontFamily: fonts.devaBold, fontSize: 13, lineHeight: 22 }}>पूरी तरह ऑफ़लाइन · इंटरनेट की ज़रूरत नहीं</Text>
        </View>
        {[
          '१८ अध्याय · ७०० श्लोक ऐप में ही सहेजे हैं।',
          'श्लोक व हिन्दी/English व्याख्या: bhagavad-gita-dataset (MIT licence)।',
          'ગુજરાતી સમજૂતી: હિન્દી અર્થનો AI અનુવાદ, સમીક્ષા બાકી.',
          'स्प्लैश चित्र AI द्वारा बनाया गया है।',
        ].map((l) => (
          <Text key={l} style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 13, lineHeight: 24, marginTop: 4 }}>•  {l}</Text>
        ))}
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 12, lineHeight: 22, marginTop: 10 }}>संस्करण 1.0.0</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 16, paddingBottom: 40, gap: 14 },
  card: { borderRadius: 20, borderWidth: 1, padding: 16 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  cardIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  seg: { flexDirection: 'row', borderRadius: 14, padding: 4, height: 54 },
  segItem: { flex: 1, borderRadius: 11, alignItems: 'center', justifyContent: 'center', gap: 2 },
  sizeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  round: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  preview: { marginTop: 12, borderRadius: 16, borderWidth: 1, padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 8, marginBottom: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 6 },
});
