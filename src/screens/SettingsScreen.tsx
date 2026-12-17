import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useI18n } from '../i18n';
import { LANGS } from '../i18n/strings';
import { useAppStore } from '../store/useAppStore';
import { devaNudge, fonts, useTheme } from '../theme';
import type { ThemeMode } from '../types';

const MODES: { key: ThemeMode; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'system', icon: 'phone-portrait-outline' },
  { key: 'light', icon: 'sunny-outline' },
  { key: 'dark', icon: 'moon-outline' },
];

export default function SettingsScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { t: tr, n, f } = useI18n();
  const { themeMode, setThemeMode, fontScale, setFontScale, bookmarks, history, clearHistory, clearBookmarks, language, setLanguage } = useAppStore();
  const [confirm, setConfirm] = useState<'h' | 'b' | null>(null);
  const soft = t.dark ? 'rgba(255,255,255,0.07)' : 'rgba(23,39,71,0.06)';

  const Card = ({ title, icon, children }: { title: string; icon: keyof typeof Ionicons.glyphMap; children: ReactNode }) => (
    <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border }]}>
      <View style={styles.cardHead}>
        <View style={[styles.cardIcon, { backgroundColor: 'rgba(232,155,50,0.15)' }]}><Ionicons name={icon} size={18} color={t.accent} /></View>
        <Text style={[devaNudge, { color: t.text, fontFamily: f.bold, fontSize: 16, lineHeight: 24, includeFontPadding: false }]}>{title}</Text>
      </View>
      {children}
    </View>
  );

  const danger = (id: 'h' | 'b', icon: keyof typeof Ionicons.glyphMap, label: string, count: number, run: () => void) => {
    const armed = confirm === id;
    return (
      <Pressable
        disabled={count === 0}
        onPress={() => { if (armed) { run(); setConfirm(null); } else { setConfirm(id); setTimeout(() => setConfirm(null), 3000); } }}
        style={[styles.row, { borderColor: armed ? '#c0392b' : t.border, opacity: count === 0 ? 0.45 : 1 }]}
      >
        <View style={[styles.cardIcon, { backgroundColor: armed ? 'rgba(192,57,43,0.12)' : 'rgba(232,155,50,0.15)' }]}><Ionicons name={icon} size={17} color={armed ? '#c0392b' : t.accent} /></View>
        <Text style={[devaNudge, { flex: 1, color: armed ? '#c0392b' : t.text, fontFamily: f.reg, fontSize: 15, lineHeight: 22, includeFontPadding: false }]}>{armed ? tr('sure') : label}</Text>
        <View style={[styles.count, { backgroundColor: soft }]}><Text style={[devaNudge, { color: t.sub, fontFamily: f.bold, fontSize: 13, lineHeight: 18, includeFontPadding: false }]}>{n(count)}</Text></View>
      </Pressable>
    );
  };

  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={[styles.body, { paddingBottom: 40 + insets.bottom }]}>
      <Card title={tr('language')} icon="language-outline">
        <View style={[styles.seg, { backgroundColor: soft, height: 52 }]}>
          {LANGS.map((l) => {
            const on = language === l.key;
            return (
              <Pressable key={l.key} onPress={() => setLanguage(l.key)} style={[styles.segItem, on && { backgroundColor: t.accent }]}>
                <Text style={{ color: on ? '#fff' : t.sub, fontFamily: l.key === 'gu' ? fonts.gu2Bold : l.key === 'en' ? fonts.latinBold : fonts.hiBold, fontSize: 15, lineHeight: 22, includeFontPadding: false }}>{l.native}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title={tr('theme')} icon="color-palette-outline">
        <View style={[styles.seg, { backgroundColor: soft }]}>
          {MODES.map((m) => {
            const on = themeMode === m.key;
            return (
              <Pressable key={m.key} onPress={() => setThemeMode(m.key)} style={[styles.segItem, on && { backgroundColor: t.accent }]}>
                <Ionicons name={m.icon} size={18} color={on ? '#fff' : t.sub} />
                <Text style={{ color: on ? '#fff' : t.sub, fontFamily: f.bold, fontSize: 13, lineHeight: 20, includeFontPadding: false }}>{tr(m.key)}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title={tr('fontSize')} icon="text-outline">
        <View style={styles.sizeRow}>
          <Pressable onPress={() => setFontScale(fontScale - 0.1)} style={[styles.round, { borderColor: t.border }]}><Ionicons name="remove" size={20} color={t.text} /></Pressable>
          <View style={[styles.track, { backgroundColor: t.border }]}>
            <View style={[styles.fill, { backgroundColor: t.accent, width: `${((fontScale - 0.8) / 0.8) * 100}%` }]} />
          </View>
          <Pressable onPress={() => setFontScale(fontScale + 0.1)} style={[styles.round, { borderColor: t.border }]}><Ionicons name="add" size={20} color={t.text} /></Pressable>
        </View>
        <Text style={{ color: t.sub, fontFamily: f.reg, textAlign: 'center', fontSize: 12, lineHeight: 22, marginTop: 6 }}>{n(Math.round(fontScale * 100))}%</Text>
        {fontScale !== 1 && <Pressable onPress={() => setFontScale(1)}><Text style={{ color: t.accent, fontFamily: f.bold, textAlign: 'center', fontSize: 13, lineHeight: 22 }}>{tr('reset')}</Text></Pressable>}
        <View style={[styles.preview, { backgroundColor: '#172747', borderColor: t.gold }]}>
          <Text style={{ color: '#FFF8E9', fontFamily: fonts.deva, fontSize: 20 * fontScale, lineHeight: 36 * fontScale, textAlign: 'center' }}>कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।</Text>
        </View>
      </Card>

      <Card title={tr('myData')} icon="folder-open-outline">
        {danger('b', 'bookmark-outline', tr('clearFavs'), bookmarks.length, clearBookmarks)}
        {danger('h', 'time-outline', tr('clearHist'), history.length, clearHistory)}
        <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 12, lineHeight: 22, marginTop: 4 }}>{tr('local')}</Text>
      </Card>

      <Card title={tr('about')} icon="information-circle-outline">
        <View style={styles.brand}>
          <Image source={require('../assets/images/logo.png')} style={{ width: 84, height: 84, borderRadius: 20 }} contentFit="cover" />
          <Text style={{ color: t.text, fontFamily: f.bold, fontSize: 18, lineHeight: 28, textAlign: 'center', marginTop: 4 }}>{tr('appTitle')}</Text>
          <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 12, lineHeight: 20 }}>{tr('version')} {n('1.0.0')}</Text>
          <View style={[styles.badge, { backgroundColor: 'rgba(46,160,67,0.14)', marginTop: 10, marginBottom: 0 }]}>
            <Ionicons name="airplane-outline" size={16} color="#2ea043" />
            <Text style={[devaNudge, { color: '#2ea043', fontFamily: f.bold, fontSize: 13, lineHeight: 18, includeFontPadding: false }]}>{tr('offline')}</Text>
          </View>
        </View>
        {([['about1', 'book-outline'], ['about2', 'document-text-outline'], ['about3', 'language-outline'], ['about4', 'image-outline']] as const).map(([k, icon], i) => (
          <View key={k} style={[styles.info, i > 0 && { borderTopWidth: 1, borderTopColor: t.border }]}>
            <View style={[styles.infoIcon, { backgroundColor: soft }]}><Ionicons name={icon} size={16} color={t.sub} /></View>
            <Text style={{ flex: 1, color: t.sub, fontFamily: f.reg, fontSize: 13, lineHeight: 22 }}>{tr(k)}</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 16, paddingBottom: 40, gap: 14 },
  card: { borderRadius: 20, borderWidth: 1, padding: 16 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  cardIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  seg: { flexDirection: 'row', borderRadius: 16, padding: 4, height: 68 },
  segItem: { flex: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 4 },
  sizeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  round: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  preview: { marginTop: 12, borderRadius: 16, borderWidth: 1, padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, borderWidth: 1, borderRadius: 14, paddingHorizontal: 10, marginBottom: 8 },
  count: { minWidth: 28, height: 24, borderRadius: 12, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  brand: { alignItems: 'center', paddingBottom: 14 },
  info: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  infoIcon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', height: 32, borderRadius: 16, paddingHorizontal: 12, marginBottom: 8 },
});
