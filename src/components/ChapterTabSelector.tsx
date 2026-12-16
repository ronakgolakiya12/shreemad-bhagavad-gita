import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../i18n';
import { devaNudge, useTheme } from '../theme';

export type Tab = 'shloka' | 'list';

export function ChapterTabSelector({ value, onChange, labels }: { value: Tab; onChange: (t: Tab) => void; labels?: Record<Tab, string> }) {
  const t = useTheme();
  const { t: tr, f } = useI18n();
  const items: { key: Tab; label: string }[] = [
    { key: 'shloka', label: labels?.shloka ?? tr('tabShloka') },
    { key: 'list', label: labels?.list ?? tr('tabList') },
  ];
  return (
    <View style={[styles.wrap, { backgroundColor: t.dark ? 'rgba(255,255,255,0.06)' : 'rgba(23,39,71,0.06)' }]}>
      {items.map((x) => {
        const on = x.key === value;
        return (
          <Pressable key={x.key} onPress={() => onChange(x.key)} style={[styles.tab, on && { backgroundColor: t.accent, elevation: 2 }]}>
            <Text style={[devaNudge, { fontFamily: f.bold, fontSize: 15, lineHeight: 22, color: on ? '#fff' : t.sub, includeFontPadding: false }]}>{x.label}</Text>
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
