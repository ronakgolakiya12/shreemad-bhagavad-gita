import { Pressable, StyleSheet, Text, View } from 'react-native';
import { fonts, useTheme } from '../theme';

export type Tab = 'shloka' | 'list';
const TABS: { key: Tab; label: string }[] = [{ key: 'shloka', label: 'श्लोक' }, { key: 'list', label: 'श्लोक सूची' }];

export function ChapterTabSelector({ value, onChange, labels }: { value: Tab; onChange: (t: Tab) => void; labels?: Record<Tab, string> }) {
  const t = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: t.card, borderColor: t.border }]}>
      {TABS.map((x) => {
        const on = x.key === value;
        return (
          <Pressable key={x.key} onPress={() => onChange(x.key)} style={[styles.tab, on && { backgroundColor: t.accent }]}>
            <Text style={{ fontFamily: fonts.devaBold, fontSize: 16, lineHeight: 28, color: on ? '#fff' : t.text }}>{labels?.[x.key] ?? x.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', borderRadius: 16, borderWidth: 1, padding: 4, marginHorizontal: 16, marginBottom: 12 },
  tab: { flex: 1, alignItems: 'center', borderRadius: 12, paddingVertical: 6 },
});
