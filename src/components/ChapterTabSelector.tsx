import { Pressable, StyleSheet, Text, View } from 'react-native';
import { fonts, useTheme } from '../theme';

export type Tab = 'shloka' | 'list';
const TABS: { key: Tab; label: string }[] = [{ key: 'shloka', label: 'श्लोक' }, { key: 'list', label: 'श्लोक सूची' }];

export function ChapterTabSelector({ value, onChange, labels }: { value: Tab; onChange: (t: Tab) => void; labels?: Record<Tab, string> }) {
  const t = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: t.dark ? 'rgba(255,255,255,0.06)' : 'rgba(23,39,71,0.06)' }]}>
      {TABS.map((x) => {
        const on = x.key === value;
        return (
          <Pressable key={x.key} onPress={() => onChange(x.key)} style={[styles.tab, on && { backgroundColor: t.accent, elevation: 2 }]}>
            <Text style={{ fontFamily: fonts.devaBold, fontSize: 15, lineHeight: 22, color: on ? '#fff' : t.sub, includeFontPadding: false }}>{labels?.[x.key] ?? x.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', borderRadius: 14, padding: 4, marginHorizontal: 16, marginBottom: 12, height: 48 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 11 },
});
