import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ChapterCard } from '../components/ChapterCard';
import { Mandala } from '../components/Mandala';
import { useI18n } from '../i18n';
import { useAppStore } from '../store/useAppStore';
import { fonts, palette, useTheme } from '../theme';
import { chapters, dailyShloka, getChapter, getShloka } from '../utils/data';

export default function ChaptersScreen() {
  const t = useTheme();
  const router = useRouter();
  const { t: tr, n, f } = useI18n();
  const lastRead = useAppStore((s) => s.lastRead);
  const daily = dailyShloka();
  const open = (c: number, s: number) => router.push({ pathname: '/shloka/[chapter]/[shloka]', params: { chapter: c, shloka: s } });
  const hdrBtn = (name: keyof typeof Ionicons.glyphMap, path: '/search' | '/favorites' | '/settings') => (
    <Pressable key={path} onPress={() => router.push(path)} style={({ pressed }) => [styles.hbtn, { backgroundColor: t.dark ? 'rgba(255,255,255,0.08)' : 'rgba(23,39,71,0.07)', opacity: pressed ? 0.6 : 1 }]}><Ionicons name={name} size={20} color={t.text} /></Pressable>
  );

  const Card = ({ label, c, s, primary }: { label: string; c: number; s: number; primary?: boolean }) => (
    <Pressable onPress={() => open(c, s)} style={[styles.mini, primary ? { backgroundColor: palette.saffron } : { backgroundColor: 'rgba(255,248,233,0.12)', borderColor: 'rgba(212,175,55,0.5)', borderWidth: 1 }]}>
      <Ionicons name={primary ? 'book' : 'sunny'} size={20} color={primary ? '#fff' : palette.gold} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: primary ? '#fff' : palette.gold, fontFamily: f.bold, fontSize: 13, lineHeight: 20 }}>{label}</Text>
        <Text numberOfLines={1} style={{ color: '#fff', fontFamily: fonts.deva, fontSize: 12, lineHeight: 20 }}>{n(c)}.{n(s)} · {getChapter(c)?.chapterNameSanskrit}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <Stack.Screen options={{ headerRight: () => <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 14 }}>{hdrBtn('search', '/search')}{hdrBtn('bookmark', '/favorites')}{hdrBtn('settings-outline', '/settings')}</View> }} />
      <FlatList
        data={chapters}
        keyExtractor={(c) => String(c.chapterNumber)}
        contentContainerStyle={{ padding: 16, paddingTop: 12 }}
        ListHeaderComponent={
          <LinearGradient colors={['#172747', '#2a3f73']} style={styles.hero}>
            <View style={styles.mandala}><Mandala size={220} opacity={0.22} /></View>
            <Text style={styles.heroTitle}>॥ श्रीमद्‌भगवद्‌गीता ॥</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
              {lastRead && getShloka(lastRead.chapter, lastRead.shloka) && <Card primary label={tr('continue')} c={lastRead.chapter} s={lastRead.shloka} />}
              <Card primary={!lastRead} label={tr('daily')} c={daily.chapter} s={daily.shloka} />
            </View>
          </LinearGradient>
        }
        renderItem={({ item }) => <ChapterCard chapter={item} onPress={() => router.push({ pathname: '/chapter/[chapter]', params: { chapter: item.chapterNumber } })} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hbtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  hero: { borderRadius: 24, padding: 20, marginBottom: 18, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(212,175,55,0.5)' },
  mandala: { position: 'absolute', right: -60, top: -60 },
  heroTitle: { color: palette.gold, fontFamily: fonts.devaBold, fontSize: 26, lineHeight: 44, textAlign: 'center' },
  mini: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
});
