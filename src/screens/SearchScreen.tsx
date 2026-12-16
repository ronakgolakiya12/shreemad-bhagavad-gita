import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { fonts, useTheme } from '../theme';
import { deva, getShloka, search } from '../utils/data';

const HINTS = ['2.47', '18.66', 'कर्मण्येवाधिकारस्ते'];

export default function SearchScreen() {
  const t = useTheme();
  const router = useRouter();
  const [q, setQ] = useState('');
  const results = useMemo(() => search(q), [q]);
  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16 }}>
      <View style={[styles.field, { backgroundColor: t.card, borderColor: t.border }]}>
        <Ionicons name="search" size={20} color={t.sub} />
        <TextInput
          value={q}
          onChangeText={setQ}
          autoFocus
          placeholder="श्लोक खोजें…"
          placeholderTextColor={t.sub}
          style={[styles.input, { color: t.text }]}
        />
        {!!q && <Pressable onPress={() => setQ('')} hitSlop={8}><Ionicons name="close-circle" size={20} color={t.sub} /></Pressable>}
      </View>
      {!q && (
        <View style={{ marginTop: 16 }}>
          <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 13, lineHeight: 24, marginBottom: 8 }}>अध्याय.श्लोक (जैसे 2.47) या संस्कृत शब्द लिखें</Text>
          <View style={styles.hints}>
            {HINTS.map((h) => (
              <Pressable key={h} onPress={() => setQ(h)} style={[styles.hint, { borderColor: t.border, backgroundColor: t.card }]}>
                <Text style={{ color: t.accent, fontFamily: fonts.deva, fontSize: 14, lineHeight: 24 }}>{h}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
      <FlatList
        data={results}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: 14 }}
        keyExtractor={(r) => `${r.chapter}-${r.shloka}`}
        ListEmptyComponent={q ? <Text style={{ color: t.sub, textAlign: 'center', fontFamily: fonts.deva, marginTop: 24 }}>कोई परिणाम नहीं</Text> : undefined}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: item.chapter, shloka: item.shloka } })}
            style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 8 }}>
            <Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 14, lineHeight: 26 }}>अध्याय {deva(item.chapter)} · श्लोक {deva(item.shloka)}</Text>
            <Text numberOfLines={2} style={{ color: t.text, fontFamily: fonts.deva, lineHeight: 28 }}>{getShloka(item.chapter, item.shloka)!.sanskrit}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, borderRadius: 16, borderWidth: 1, paddingHorizontal: 14 },
  // system font on purpose: Devanagari webfont ascent pushes typed text off-centre inside inputs
  input: { flex: 1, height: '100%', fontSize: 16, paddingVertical: 0, ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : {}) },
  hints: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hint: { borderWidth: 1, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 4 },
});
