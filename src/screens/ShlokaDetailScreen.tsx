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
        <View style={styles.chip}>
          <Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 14, lineHeight: 26 }}>अध्याय {deva(ref.chapter)}  ·  श्लोक {deva(ref.shloka)}</Text>
        </View>
        <View>
          <View style={styles.mandala}><Mandala size={200} opacity={0.18} /></View>
          <LanguageSection hero title="संस्कृत श्लोक" text={s.sanskrit} kind="deva" />
        </View>
        <LanguageSection title="ગુજરાતી શ્લોક" text={s.gujaratiShloka} kind="guj" />
        <LanguageSection title="हिन्दी व्याख्या" text={s.hindiExplanation} kind="deva" />
        <LanguageSection title="ગુજરાતી સમજૂતી" text={s.gujaratiExplanation} kind="guj" emptyNote="ગુજરાતી સમજૂતી ટૂંક સમયમાં ઉપલબ્ધ થશે." />
        <LanguageSection title="English Explanation" text={s.englishExplanation} kind="latin" />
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
  chip: { alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 2, borderRadius: 20, backgroundColor: 'rgba(232,155,50,0.14)', marginBottom: 12 },
  mandala: { position: 'absolute', right: -50, top: -40, zIndex: 1 },
  icon: { padding: 6 },
  bar: { position: 'absolute', bottom: 14, left: 14, right: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 28, borderWidth: 1, elevation: 8, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  toast: { position: 'absolute', top: -40, alignSelf: 'center', left: '35%', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14, overflow: 'hidden', fontSize: 13 },
});
