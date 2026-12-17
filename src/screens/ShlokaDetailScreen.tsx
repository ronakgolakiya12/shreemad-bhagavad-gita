import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { PanResponder, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { LanguageSection } from '../components/LanguageSection';
import { Mandala } from '../components/Mandala';
import { useAppStore } from '../store/useAppStore';
import { useI18n } from '../i18n';
import { devaNudge, useTheme } from '../theme';
import { adjacent, getChapter, getShloka, key } from '../utils/data';

export default function ShlokaDetailScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t: tr, n, f } = useI18n();
  const p = useLocalSearchParams<{ chapter: string; shloka: string }>();
  const ref = { chapter: Number(p.chapter), shloka: Number(p.shloka) };
  const s = getShloka(ref.chapter, ref.shloka);
  const { fontScale, setFontScale, bookmarks, toggleBookmark, addHistory } = useAppStore();
  const [note, setNote] = useState('');

  // swipe: left = next shloka, right = previous (horizontal-dominant drags only, so vertical scrolling is untouched)
  const nav = useRef<{ prev: () => void; next: () => void }>({ prev: () => {}, next: () => {} });
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
      onPanResponderRelease: (_, g) => { if (g.dx < -70) nav.current.next(); else if (g.dx > 70) nav.current.prev(); },
    }),
  ).current;

  useEffect(() => { if (s) addHistory(ref); }, [ref.chapter, ref.shloka]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!s) return null;

  const prev = adjacent(ref, -1), next = adjacent(ref, 1);
  const go = (r: typeof ref | null) => r && router.replace({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: r.chapter, shloka: r.shloka } });
  nav.current = { prev: () => go(prev), next: () => go(next) };
  const saved = bookmarks.includes(key(ref));
  const text = `${tr('appTitle')} ${ref.chapter}.${ref.shloka}\n\n${s.sanskrit}\n\n${s.gujaratiShloka}`;
  const flash = (m: string) => { setNote(m); setTimeout(() => setNote(''), 1400); };

  const Icon = ({ name, onPress, color, disabled }: { name: keyof typeof Ionicons.glyphMap; onPress: () => void; color?: string; disabled?: boolean }) => (
    <Pressable onPress={onPress} disabled={disabled} hitSlop={6} style={[styles.icon, disabled && { opacity: 0.3 }]}>
      <Ionicons name={name} size={24} color={color ?? t.text} />
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: getChapter(ref.chapter)!.chapterNameSanskrit }} />
      <View style={{ flex: 1 }} {...pan.panHandlers}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 + insets.bottom }}>
        <View style={styles.progressRow}>
          <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 13, lineHeight: 22 }}>{tr('chapter')} {n(ref.chapter)}</Text>
          <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 13, lineHeight: 22 }}>{n(ref.shloka)} / {n(getChapter(ref.chapter)!.totalShlokas)}</Text>
        </View>
        <View style={[styles.track, { backgroundColor: t.border }]}>
          <View style={[styles.fill, { backgroundColor: t.accent, width: `${(ref.shloka / getChapter(ref.chapter)!.totalShlokas) * 100}%` }]} />
        </View>
        <View style={{ marginTop: 26 }}>
          <View style={styles.mandala}><Mandala size={200} opacity={0.18} /></View>
          <LanguageSection hero title={tr('sanskritShloka')} text={s.sanskrit} kind="deva" />
          <View style={[styles.medal, { backgroundColor: t.accent, borderColor: t.bg }]}><Text style={[styles.medalText, devaNudge, { fontFamily: f.bold }]}>{n(ref.shloka)}</Text></View>
        </View>
        <LanguageSection title={tr('gujaratiShloka')} badge="ગુ" text={s.gujaratiShloka} kind="guj" center />
        <LanguageSection title={tr('hindiExp')} badge="हि" text={s.hindiExplanation} kind="deva" />
        <LanguageSection title={tr('gujaratiExp')} badge="ગુ" text={s.gujaratiExplanation} kind="guj" />
        <LanguageSection title={tr('englishExp')} badge="En" text={s.englishExplanation} kind="latin" />
      </ScrollView>
      </View>

      <View style={[styles.bar, { bottom: 14 + insets.bottom, backgroundColor: t.card, borderColor: t.border }]}>
        {!!note && <View pointerEvents="none" style={styles.toastWrap}><Text style={[styles.toast, { backgroundColor: t.text, color: t.bg, fontFamily: f.reg }]}>{note}</Text></View>}
        <Icon name="chevron-back-circle" onPress={() => go(prev)} disabled={!prev} color={t.accent} />
        <Icon name="remove-circle-outline" onPress={() => setFontScale(fontScale - 0.1)} />
        <Icon name="add-circle-outline" onPress={() => setFontScale(fontScale + 0.1)} />
        <Icon name={saved ? 'bookmark' : 'bookmark-outline'} color={saved ? t.accent : t.text} onPress={() => { toggleBookmark(key(ref)); flash(tr(saved ? 'unsaved' : 'saved')); }} />
        <Icon name="copy-outline" onPress={async () => { await Clipboard.setStringAsync(text); flash(tr('copied')); }} />
        <Icon name="share-social-outline" onPress={() => Share.share({ message: text })} />
        <Icon name="chevron-forward-circle" onPress={() => go(next)} disabled={!next} color={t.accent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6, paddingHorizontal: 4 },
  track: { height: 4, borderRadius: 2, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2 },
  medal: { position: 'absolute', top: -20, alignSelf: 'center', width: 40, height: 40, borderRadius: 20, borderWidth: 4, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  medalText: { color: '#fff', fontSize: 16, lineHeight: 22, includeFontPadding: false },
  mandala: { position: 'absolute', right: -50, top: -40, zIndex: 1 },
  icon: { padding: 6 },
  bar: { position: 'absolute', bottom: 14, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 28, borderWidth: 1, elevation: 8, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  toastWrap: { position: 'absolute', top: -46, left: 0, right: 0, alignItems: 'center' },
  toast: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 16, overflow: 'hidden', fontSize: 13, lineHeight: 20 },
});
