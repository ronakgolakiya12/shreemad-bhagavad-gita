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

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ title: ch.chapterNameSanskrit }} />
      <View style={styles.head}>
        <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 26, lineHeight: 44, textAlign: 'center' }}>{ch.chapterNameSanskrit}</Text>
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 14, lineHeight: 26 }}>अध्याय {deva(ch.chapterNumber)} · श्लोक {deva(ch.totalShlokas)}</Text>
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

const styles = StyleSheet.create({ head: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 10 } });
