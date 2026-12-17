import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ChapterTabSelector, type Tab } from '../components/ChapterTabSelector';
import { Mandala } from '../components/Mandala';
import { ShlokaCard, ShlokaTile } from '../components/ShlokaCard';
import { useI18n } from '../i18n';
import { devaNudge, fonts, palette } from '../theme';
import { useTheme } from '../theme';
import { getChapter } from '../utils/data';

export default function ChapterReadingScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t: tr, n, f } = useI18n();
  const { chapter } = useLocalSearchParams<{ chapter: string }>();
  const ch = getChapter(Number(chapter));
  const [tab, setTab] = useState<Tab>('shloka');
  if (!ch) return null;
  const open = (s: number) => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: ch.chapterNumber, shloka: s } });

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: `${tr('chapter')} ${n(ch.chapterNumber)}` }} />
      <LinearGradient colors={['#172747', '#2a3f73']} style={styles.hero}>
        <View style={styles.mandala}><Mandala size={190} opacity={0.22} /></View>
        <View style={styles.medal}><Text style={[styles.medalText, devaNudge, { fontFamily: f.bold }]}>{n(ch.chapterNumber)}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{ch.chapterNameSanskrit}</Text>
          <Text style={[styles.sub, { fontFamily: f.reg }]}>{tr('chapter')} {n(ch.chapterNumber)}  ·  {tr('totalShlokas')} {n(ch.totalShlokas)}</Text>
        </View>
      </LinearGradient>
      <ChapterTabSelector value={tab} onChange={setTab} />
      {tab === 'shloka' ? (
        <FlatList key="s" data={ch.shlokas} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 16, paddingTop: 4, paddingBottom: 16 + insets.bottom }}
          renderItem={({ item }) => <ShlokaCard shloka={item} onPress={() => open(item.shlokaNumber)} />} />
      ) : (
        <>
        <View style={styles.legend}>
          <View style={styles.lg}><View style={{ width: 12, height: 12, borderRadius: 6, borderWidth: 1.5, borderColor: palette.gold }} /><Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 12, lineHeight: 18 }}>{tr('read')}</Text></View>
          <View style={styles.lg}><View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: t.accent }} /><Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 12, lineHeight: 18 }}>{tr('favorites')}</Text></View>
        </View>
        <FlatList key="l" data={ch.shlokas} numColumns={5} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 12, paddingTop: 4, paddingBottom: 12 + insets.bottom }}
          renderItem={({ item }) => <ShlokaTile chapter={ch.chapterNumber} n={item.shlokaNumber} onPress={() => open(item.shlokaNumber)} />} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: 16, marginTop: 12, marginBottom: 14, padding: 16, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(212,175,55,0.5)' },
  mandala: { position: 'absolute', right: -50, top: -60 },
  medal: { width: 54, height: 54, borderRadius: 27, borderWidth: 2, borderColor: palette.gold, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,248,233,0.08)' },
  medalText: { color: palette.gold, fontSize: 24, lineHeight: 30, includeFontPadding: false },
  name: { color: palette.cream, fontFamily: fonts.devaBold, fontSize: 24, lineHeight: 40 },
  sub: { color: palette.cream, opacity: 0.85, fontSize: 14, lineHeight: 22 },
  legend: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginBottom: 6 },
  lg: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
