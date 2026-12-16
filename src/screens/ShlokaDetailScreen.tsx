import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { LanguageSection } from '../components/LanguageSection';
import { Mandala } from '../components/Mandala';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import { adjacent, deva, getChapter, getShloka, key } from '../utils/data';

export default function ShlokaDetailScreen() {
  const t = useTheme();
  const router = useRouter();
  const p = useLocalSearchParams<{ chapter: string; shloka: string }>();
  const ref = { chapter: Number(p.chapter), shloka: Number(p.shloka) };
  const s = getShloka(ref.chapter, ref.shloka);
  const { fontScale, setFontScale, bookmarks, toggleBookmark, addHistory } = useAppStore();
  const [note, setNote] = useState('');

  useEffect(() => { if (s) addHistory(ref); }, [ref.chapter, ref.shloka]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!s) return null;

  const prev = adjacent(ref, -1), next = adjacent(ref, 1);
  const go = (r: typeof ref | null) => r && router.replace({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: r.chapter, shloka: r.shloka } });
  const saved = bookmarks.includes(key(ref));
  const text = `श्रीमद्‌भगवद्‌गीता ${ref.chapter}.${ref.shloka}\n\n${s.sanskrit}\n\n${s.gujaratiShloka}`;
  const flash = (m: string) => { setNote(m); setTimeout(() => setNote(''), 1400); };

  const Icon = ({ name, onPress, color, disabled }: { name: keyof typeof Ionicons.glyphMap; onPress: () => void; color?: string; disabled?: boolean }) => (
    <Pressable onPress={onPress} disabled={disabled} hitSlop={6} style={[styles.icon, disabled && { opacity: 0.3 }]}>
      <Ionicons name={name} size={24} color={color ?? t.text} />
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: getChapter(ref.chapter)!.chapterNameSanskrit }} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
        <View style={styles.progressRow}>
          <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 13, lineHeight: 22 }}>अध्याय {deva(ref.chapter)}</Text>
          <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 13, lineHeight: 22 }}>{deva(ref.shloka)} / {deva(getChapter(ref.chapter)!.totalShlokas)}</Text>
        </View>
        <View style={[styles.track, { backgroundColor: t.border }]}>
          <View style={[styles.fill, { backgroundColor: t.accent, width: `${(ref.shloka / getChapter(ref.chapter)!.totalShlokas) * 100}%` }]} />
        </View>
        <View style={{ marginTop: 26 }}>
          <View style={styles.mandala}><Mandala size={200} opacity={0.18} /></View>
          <LanguageSection hero title="संस्कृत श्लोक" text={s.sanskrit} kind="deva" />
          <View style={[styles.medal, { backgroundColor: t.accent, borderColor: t.bg }]}><Text style={styles.medalText}>{deva(ref.shloka)}</Text></View>
        </View>
        <LanguageSection title="ગુજરાતી શ્લોક" badge="ગુ" text={s.gujaratiShloka} kind="guj" />
        <LanguageSection title="हिन्दी व्याख्या" badge="हि" text={s.hindiExplanation} kind="deva" />
        <LanguageSection title="ગુજરાતી સમજૂતી" badge="ગુ" text={s.gujaratiExplanation} kind="guj" moreLabel="વધુ વાંચો" emptyNote="ગુજરાતી સમજૂતી ટૂંક સમયમાં ઉપલબ્ધ થશે." />
        <LanguageSection title="English Explanation" badge="En" text={s.englishExplanation} kind="latin" moreLabel="Read more" />
      </ScrollView>

      <View style={[styles.bar, { backgroundColor: t.card, borderColor: t.border }]}>
        {!!note && <Text style={[styles.toast, { backgroundColor: t.text, color: t.bg }]}>{note}</Text>}
        <Icon name="chevron-back-circle" onPress={() => go(prev)} disabled={!prev} color={t.accent} />
        <Icon name="remove-circle-outline" onPress={() => setFontScale(fontScale - 0.1)} />
        <Icon name="add-circle-outline" onPress={() => setFontScale(fontScale + 0.1)} />
        <Icon name={saved ? 'bookmark' : 'bookmark-outline'} color={saved ? t.accent : t.text} onPress={() => toggleBookmark(key(ref))} />
        <Icon name="copy-outline" onPress={async () => { await Clipboard.setStringAsync(text); flash('कॉपी हो गया'); }} />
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
  medalText: { color: '#fff', fontFamily: fonts.devaBold, fontSize: 16, lineHeight: 28 },
  mandala: { position: 'absolute', right: -50, top: -40, zIndex: 1 },
  icon: { padding: 6 },
  bar: { position: 'absolute', bottom: 14, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 28, borderWidth: 1, elevation: 8, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  toast: { position: 'absolute', top: -40, alignSelf: 'center', left: '35%', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14, overflow: 'hidden', fontSize: 13 },
});
