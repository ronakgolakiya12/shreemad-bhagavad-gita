import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { ChapterTabSelector } from '../components/ChapterTabSelector';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import { deva, getShloka, parseKey } from '../utils/data';
import type { Ref } from '../types';

export default function FavoritesScreen() {
  const t = useTheme();
  const router = useRouter();
  const { bookmarks, history, clearHistory } = useAppStore();
  const [tab, setTab] = useState<'shloka' | 'list'>('shloka'); // shloka = favorites, list = history
  const data: Ref[] = tab === 'shloka' ? bookmarks.map(parseKey) : history;

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, paddingTop: 12 }}>
      <ChapterTabSelector value={tab} onChange={setTab} labels={{ shloka: 'प्रिय', list: 'इतिहास' }} />
      {tab === 'list' && history.length > 0 && (
        <Pressable onPress={clearHistory} style={{ alignSelf: 'flex-end', paddingHorizontal: 20, paddingBottom: 6 }}>
          <Text style={{ color: t.accent, fontFamily: fonts.deva, lineHeight: 26 }}>इतिहास साफ़ करें</Text>
        </Pressable>
      )}
      <FlatList
        data={data}
        keyExtractor={(r) => `${r.chapter}-${r.shloka}`}
        contentContainerStyle={{ padding: 16, paddingTop: 4 }}
        ListEmptyComponent={<Text style={{ color: t.sub, fontFamily: fonts.deva, textAlign: 'center', marginTop: 40 }}>अभी कुछ नहीं है।</Text>}
        renderItem={({ item }) => {
          const s = getShloka(item.chapter, item.shloka);
          if (!s) return null;
          return (
            <Pressable onPress={() => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: item.chapter, shloka: item.shloka } })}
              style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 8 }}>
              <Text style={{ color: t.accent, fontFamily: fonts.devaBold, lineHeight: 26 }}>अध्याय {deva(item.chapter)} · श्लोक {deva(item.shloka)}</Text>
              <Text numberOfLines={2} style={{ color: t.text, fontFamily: fonts.deva, lineHeight: 28 }}>{s.sanskrit}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
