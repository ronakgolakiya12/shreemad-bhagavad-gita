import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { fonts, useTheme } from '../theme';
import { deva, getShloka, search } from '../utils/data';

export default function SearchScreen() {
  const t = useTheme();
  const router = useRouter();
  const [q, setQ] = useState('');
  const results = useMemo(() => search(q), [q]);
  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16 }}>
      <TextInput value={q} onChangeText={setQ} autoFocus placeholder="2.47 या संस्कृत शब्द (e.g. कर्मण्येवाधिकारस्ते)" placeholderTextColor={t.sub}
        style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 12, color: t.text, fontFamily: fonts.deva, fontSize: 16, marginBottom: 12 }} />
      <FlatList
        data={results}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(r) => `${r.chapter}-${r.shloka}`}
        ListEmptyComponent={q ? <Text style={{ color: t.sub, textAlign: 'center', fontFamily: fonts.deva }}>कोई परिणाम नहीं</Text> : undefined}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: item.chapter, shloka: item.shloka } })}
            style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 8 }}>
            <Text style={{ color: t.accent, fontFamily: fonts.devaBold, lineHeight: 26 }}>अध्याय {deva(item.chapter)} · श्लोक {deva(item.shloka)}</Text>
            <Text numberOfLines={2} style={{ color: t.text, fontFamily: fonts.deva, lineHeight: 28 }}>{getShloka(item.chapter, item.shloka)!.sanskrit}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
