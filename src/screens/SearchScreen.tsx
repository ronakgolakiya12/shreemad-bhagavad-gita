import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useI18n } from '../i18n';
import { devaNudge, fonts, useTheme } from '../theme';
import { getShloka, search } from '../utils/data';

const HINTS = ['2.47', '18.66', 'कर्मण्येवाधिकारस्ते'];

export default function SearchScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t: tr, n, f } = useI18n();
  const [q, setQ] = useState('');
  const results = useMemo(() => search(q), [q]);
  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16 }}>
      <View style={[styles.field, { backgroundColor: t.card, borderColor: t.border }]}>
        <Ionicons name="search" size={20} color={t.sub} />
        <TextInput value={q} onChangeText={setQ} autoFocus placeholder={tr('searchPlaceholder')} placeholderTextColor={t.sub} style={[styles.input, { color: t.text }]} />
        {!!q && <Pressable onPress={() => setQ('')} hitSlop={8}><Ionicons name="close-circle" size={20} color={t.sub} /></Pressable>}
      </View>
      {!q && (
        <View style={{ marginTop: 16 }}>
          <Text style={{ color: t.sub, fontFamily: f.reg, fontSize: 13, lineHeight: 22, marginBottom: 10 }}>{tr('searchHint')}</Text>
          <View style={styles.hints}>
            {HINTS.map((h) => (
              <Pressable key={h} onPress={() => setQ(h)} style={[styles.hint, { borderColor: t.border, backgroundColor: t.card }]}>
                <Text style={[devaNudge, { color: t.accent, fontFamily: /[\u0900-\u097F]/.test(h) ? fonts.deva : fonts.latin, fontSize: 14, lineHeight: 20, includeFontPadding: false }]}>{h}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
      <FlatList
        data={results}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: 14, paddingBottom: insets.bottom }}
        keyExtractor={(r) => `${r.chapter}-${r.shloka}`}
        ListEmptyComponent={q ? <Text style={{ color: t.sub, textAlign: 'center', fontFamily: f.reg, marginTop: 24 }}>{tr('noResults')}</Text> : undefined}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: item.chapter, shloka: item.shloka } })}
            style={{ backgroundColor: t.card, borderColor: t.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 8 }}>
            <Text style={{ color: t.accent, fontFamily: f.bold, fontSize: 14, lineHeight: 24 }}>{tr('chapter')} {n(item.chapter)} · {tr('shloka')} {n(item.shloka)}</Text>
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
  hint: { height: 36, borderWidth: 1, borderRadius: 18, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center' },
});
