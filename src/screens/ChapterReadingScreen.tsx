import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ChapterTabSelector, type Tab } from '../components/ChapterTabSelector';
import { ShlokaCard, ShlokaListItem } from '../components/ShlokaCard';
import { fonts, useTheme } from '../theme';
import { deva, getChapter } from '../utils/data';

export default function ChapterReadingScreen() {
  const t = useTheme();
  const router = useRouter();
  const { chapter } = useLocalSearchParams<{ chapter: string }>();
  const ch = getChapter(Number(chapter));
  const [tab, setTab] = useState<Tab>('shloka');
  if (!ch) return null;
  const open = (s: number) => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: ch.chapterNumber, shloka: s } });

  const Meta = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.meta}>
      <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 12, lineHeight: 20 }}>{label}</Text>
      <Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 18, lineHeight: 28 }}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: `अध्याय ${deva(ch.chapterNumber)}` }} />
      <View style={styles.head}>
        <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 26, lineHeight: 44, textAlign: 'center' }}>{ch.chapterNameSanskrit}</Text>
        <View style={styles.metaRow}>
          <Meta label="अध्याय" value={deva(ch.chapterNumber)} />
          <View style={[styles.sep, { backgroundColor: t.gold }]} />
          <Meta label="कुल श्लोक" value={deva(ch.totalShlokas)} />
        </View>
      </View>
      <ChapterTabSelector value={tab} onChange={setTab} />
      {tab === 'shloka' ? (
        <FlatList key="s" data={ch.shlokas} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 16, paddingTop: 4 }}
          renderItem={({ item }) => <ShlokaCard shloka={item} onPress={() => open(item.shlokaNumber)} />} />
      ) : (
        <FlatList key="l" data={ch.shlokas} keyExtractor={(s) => s.id} contentContainerStyle={{ padding: 16, paddingTop: 4 }}
          renderItem={({ item }) => <ShlokaListItem n={item.shlokaNumber} onPress={() => open(item.shlokaNumber)} />} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  meta: { alignItems: 'center', paddingHorizontal: 22 },
  sep: { width: 1.5, height: 30, opacity: 0.6 },
});
