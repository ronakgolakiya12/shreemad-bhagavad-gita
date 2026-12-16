import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ChapterTabSelector, type Tab } from '../components/ChapterTabSelector';
import { Mandala } from '../components/Mandala';
import { ShlokaCard, ShlokaTile } from '../components/ShlokaCard';
import { fonts, palette, useTheme } from '../theme';
import { deva, getChapter } from '../utils/data';

export default function ChapterReadingScreen() {
  const t = useTheme();
  const router = useRouter();
  const { chapter } = useLocalSearchParams<{ chapter: string }>();
  const ch = getChapter(Number(chapter));
  const [tab, setTab] = useState<Tab>('shloka');
  if (!ch) return null;
  const open = (s: number) => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: ch.chapterNumber, shloka: s } });

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: `अध्याय ${deva(ch.chapterNumber)}` }} />
      <LinearGradient colors={['#172747', '#2a3f73']} style={styles.hero}>
        <View style={styles.mandala}><Mandala size={190} opacity={0.22} /></View>
        <View style={styles.medal}><Text style={styles.medalText}>{deva(ch.chapterNumber)}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{ch.chapterNameSanskrit}</Text>
          <Text style={styles.sub}>अध्याय {deva(ch.chapterNumber)}  ·  कुल श्लोक {deva(ch.totalShlokas)}</Text>
        </View>
      </LinearGradient>
      <ChapterTabSelector value={tab} onChange={setTab} />
      {tab === 'shloka' ? (
        <FlatList key="s" data={ch.shlokas} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 16, paddingTop: 4 }}
          renderItem={({ item }) => <ShlokaCard shloka={item} onPress={() => open(item.shlokaNumber)} />} />
      ) : (
        <FlatList key="l" data={ch.shlokas} numColumns={4} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 12, paddingTop: 4 }}
          renderItem={({ item }) => <ShlokaTile n={item.shlokaNumber} onPress={() => open(item.shlokaNumber)} />} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: 16, marginTop: 12, marginBottom: 14, padding: 16, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(212,175,55,0.5)' },
  mandala: { position: 'absolute', right: -50, top: -60 },
  medal: { width: 54, height: 54, borderRadius: 27, borderWidth: 2, borderColor: palette.gold, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,248,233,0.08)' },
  medalText: { color: palette.gold, fontFamily: fonts.devaBold, fontSize: 24, lineHeight: 40 },
  name: { color: palette.cream, fontFamily: fonts.devaBold, fontSize: 22, lineHeight: 36 },
  sub: { color: palette.gold, fontFamily: fonts.deva, fontSize: 13, lineHeight: 22 },
});
