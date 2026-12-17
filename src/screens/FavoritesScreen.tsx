import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { ChapterTabSelector } from '../components/ChapterTabSelector';
import { useI18n } from '../i18n';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import type { Ref } from '../types';
import { getShloka, parseKey } from '../utils/data';

export default function FavoritesScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t: tr, n, f } = useI18n();
  const { bookmarks, history, clearHistory } = useAppStore();
  const [tab, setTab] = useState<'shloka' | 'list'>('shloka'); // shloka = favorites, list = history
  const data: Ref[] = tab === 'shloka' ? bookmarks.map(parseKey) : history;

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, paddingTop: 8 }}>
      <ChapterTabSelector value={tab} onChange={setTab} labels={{ shloka: tr('favorites'), list: tr('history') }} />
      {tab === 'list' && history.length > 0 && (
        <Pressable onPress={clearHistory} style={{ alignSelf: 'flex-end', paddingHorizontal: 20, paddingBottom: 6 }}>
          <Text style={{ color: t.accent, fontFamily: f.reg, fontSize: 13, lineHeight: 22 }}>{tr('clearHistory')}</Text>
        </Pressable>
      )}
      <FlatList
        data={data}
        keyExtractor={(r) => `${r.chapter}-${r.shloka}`}
        contentContainerStyle={{ padding: 16, paddingTop: 4, paddingBottom: 16 + insets.bottom }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 70, paddingHorizontal: 30 }}>
            <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: 'rgba(232,155,50,0.14)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Ionicons name={tab === 'shloka' ? 'bookmark-outline' : 'time-outline'} size={38} color={t.accent} />
            </View>
            <Text style={{ color: t.text, fontFamily: f.bold, fontSize: 18, lineHeight: 28, textAlign: 'center' }}>{tr(tab === 'shloka' ? 'noFavs' : 'noHist')}</Text>
            <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 14, lineHeight: 22, textAlign: 'center', marginTop: 6 }}>{tr(tab === 'shloka' ? 'noFavsHint' : 'noHistHint')}</Text>
          </View>
        }
        renderItem={({ item }) => {
          const s = getShloka(item.chapter, item.shloka);
          if (!s) return null;
          return (
            <Pressable onPress={() => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: item.chapter, shloka: item.shloka } })}
              style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 8 }}>
              <Text style={{ color: t.accent, fontFamily: f.bold, fontSize: 14, lineHeight: 24 }}>{tr('chapter')} {n(item.chapter)} · {tr('shloka')} {n(item.shloka)}</Text>
              <Text numberOfLines={2} style={{ color: t.text, fontFamily: fonts.deva, lineHeight: 28 }}>{s.sanskrit}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
