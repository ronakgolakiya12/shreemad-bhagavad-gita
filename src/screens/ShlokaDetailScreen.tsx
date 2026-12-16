import * as Clipboard from 'expo-clipboard';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { LanguageSection } from '../components/LanguageSection';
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
  const [speaking, setSpeaking] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => { if (s) addHistory(ref); Speech.stop(); setSpeaking(false); }, [ref.chapter, ref.shloka]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { Speech.stop(); }, []);
  if (!s) return null;

  const prev = adjacent(ref, -1), next = adjacent(ref, 1);
  const go = (r: typeof ref | null) => r && router.replace({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: r.chapter, shloka: r.shloka } });
  const saved = bookmarks.includes(key(ref));
  const text = `श्रीमद्भगवद्गीता ${ref.chapter}.${ref.shloka}\n\n${s.sanskrit}\n\n${s.gujaratiShloka}`;
  const flash = (m: string) => { setNote(m); setTimeout(() => setNote(''), 1500); };
  const speak = () => {
    if (speaking) { Speech.stop(); setSpeaking(false); return; }
    setSpeaking(true);
    Speech.speak(s.sanskrit, { language: 'hi-IN', rate: 0.8, onDone: () => setSpeaking(false), onStopped: () => setSpeaking(false), onError: () => setSpeaking(false) });
  };

  const Btn = ({ label, onPress, on }: { label: string; onPress: () => void; on?: boolean }) => (
    <Pressable onPress={onPress} style={[styles.btn, { borderColor: t.border, backgroundColor: on ? t.accent : t.card }]}>
      <Text style={{ color: on ? '#fff' : t.text, fontFamily: fonts.deva, fontSize: 13, lineHeight: 24 }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: `${getChapter(ref.chapter)!.chapterNameSanskrit}` }} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <Text style={{ color: t.sub, fontFamily: fonts.deva, textAlign: 'center', fontSize: 14, lineHeight: 26, marginBottom: 8 }}>
          अध्याय {deva(ref.chapter)} · श्लोक {deva(ref.shloka)}
        </Text>
        <View style={styles.actions}>
          <Btn label={saved ? '★ प्रिय' : '☆ प्रिय'} on={saved} onPress={() => toggleBookmark(key(ref))} />
          <Btn label="साझा" onPress={() => Share.share({ message: text })} />
          <Btn label="कॉपी" onPress={async () => { await Clipboard.setStringAsync(text); flash('कॉपी हो गया'); }} />
          <Btn label={speaking ? '■ रोकें' : '🔊 सुनें'} on={speaking} onPress={speak} />
        </View>
        <View style={styles.actions}>
          <Btn label="A−" onPress={() => setFontScale(fontScale - 0.1)} />
          <Btn label="A+" onPress={() => setFontScale(fontScale + 0.1)} />
        </View>
        {!!note && <Text style={{ color: t.accent, textAlign: 'center', marginBottom: 6 }}>{note}</Text>}

        <LanguageSection title="संस्कृत श्लोक" text={s.sanskrit} kind="deva" center />
        <LanguageSection title="ગુજરાતી શ્લોક" text={s.gujaratiShloka} kind="guj" center />
        <LanguageSection title="हिन्दी व्याख्या" text={s.hindiExplanation} kind="deva" />
        <LanguageSection title="ગુજરાતી સમજૂતી" text={s.gujaratiExplanation} kind="guj" emptyNote="ગુજરાતી સમજૂતી ટૂંક સમયમાં ઉપલબ્ધ થશે." />
        <LanguageSection title="English Explanation" text={s.englishExplanation} kind="latin" />
      </ScrollView>
      <View style={[styles.nav, { backgroundColor: t.card, borderColor: t.border }]}>
        <Pressable disabled={!prev} onPress={() => go(prev)} style={[styles.navBtn, !prev && { opacity: 0.35 }]}><Text style={{ color: t.text, fontFamily: fonts.devaBold, lineHeight: 28 }}>‹ पिछला</Text></Pressable>
        <Pressable disabled={!next} onPress={() => go(next)} style={[styles.navBtn, !next && { opacity: 0.35 }]}><Text style={{ color: t.text, fontFamily: fonts.devaBold, lineHeight: 28 }}>अगला ›</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' },
  btn: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 4 },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 10, borderTopWidth: 1 },
  navBtn: { paddingVertical: 6, paddingHorizontal: 16 },
});
