import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ChapterCard } from '../components/ChapterCard';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import { chapters, dailyShloka, deva, getShloka } from '../utils/data';

export default function ChaptersScreen() {
  const t = useTheme();
  const router = useRouter();
  const lastRead = useAppStore((s) => s.lastRead);
  const daily = dailyShloka();
  const open = (c: number, s: number) => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: c, shloka: s } });

  const Banner = ({ label, c, s }: { label: string; c: number; s: number }) => (
    <Pressable onPress={() => open(c, s)} style={[styles.banner, { backgroundColor: t.accent }]}>
      <Text style={styles.bannerLabel}>{label}</Text>
      <Text style={styles.bannerText}>अध्याय {deva(c)} · श्लोक {deva(s)}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.root, { backgroundColor: t.bg }]}>
      <View style={styles.tools}>
        {[['खोजें', '/search'], ['प्रिय', '/favorites'], ['सेटिंग्स', '/settings']].map(([l, p]) => (
          <Pressable key={p} onPress={() => router.push(p as '/search')} style={[styles.tool, { backgroundColor: t.card, borderColor: t.border }]}>
            <Text style={{ color: t.text, fontFamily: fonts.deva, fontSize: 14, lineHeight: 26 }}>{l}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={chapters}
        keyExtractor={(c) => String(c.chapterNumber)}
        contentContainerStyle={{ padding: 16, paddingTop: 4 }}
        ListHeaderComponent={
          <View style={{ gap: 10, marginBottom: 14 }}>
            {lastRead && getShloka(lastRead.chapter, lastRead.shloka) && <Banner label="पठन जारी रखें" c={lastRead.chapter} s={lastRead.shloka} />}
            <Banner label="आज का श्लोक" c={daily.chapter} s={daily.shloka} />
          </View>
        }
        renderItem={({ item }) => (
          <ChapterCard chapter={item} onPress={() => router.push({ pathname: '/chapter/[chapter]', params: { chapter: item.chapterNumber } })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  tools: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 10 },
  tool: { flex: 1, alignItems: 'center', borderRadius: 12, borderWidth: 1, paddingVertical: 4 },
  banner: { borderRadius: 16, padding: 14 },
  bannerLabel: { color: '#fff', fontFamily: fonts.devaBold, fontSize: 15, lineHeight: 26 },
  bannerText: { color: '#fff', fontFamily: fonts.deva, fontSize: 14, lineHeight: 24 },
});
