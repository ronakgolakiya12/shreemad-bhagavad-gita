import { Pressable, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';
import type { ThemeMode } from '../types';

const MODES: [ThemeMode, string][] = [['system', 'सिस्टम'], ['light', 'लाइट'], ['dark', 'डार्क']];

export default function SettingsScreen() {
  const t = useTheme();
  const { themeMode, setThemeMode, fontScale, setFontScale } = useAppStore();
  const chip = (on: boolean) => ({ flex: 1, alignItems: 'center' as const, padding: 8, borderRadius: 12, borderWidth: 1, borderColor: t.border, backgroundColor: on ? t.accent : t.card });
  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16, gap: 10 }}>
      <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 17, lineHeight: 30 }}>थीम</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {MODES.map(([m, l]) => (
          <Pressable key={m} onPress={() => setThemeMode(m)} style={chip(themeMode === m)}>
            <Text style={{ color: themeMode === m ? '#fff' : t.text, fontFamily: fonts.deva, lineHeight: 26 }}>{l}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={{ color: t.text, fontFamily: fonts.devaBold, fontSize: 17, lineHeight: 30, marginTop: 14 }}>अक्षर आकार ({Math.round(fontScale * 100)}%)</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pressable onPress={() => setFontScale(fontScale - 0.1)} style={chip(false)}><Text style={{ color: t.text, fontSize: 18 }}>A−</Text></Pressable>
        <Pressable onPress={() => setFontScale(1)} style={chip(false)}><Text style={{ color: t.text, fontFamily: fonts.deva, lineHeight: 28 }}>सामान्य</Text></Pressable>
        <Pressable onPress={() => setFontScale(fontScale + 0.1)} style={chip(false)}><Text style={{ color: t.text, fontSize: 18 }}>A+</Text></Pressable>
      </View>
      <View style={{ backgroundColor: t.card, borderRadius: 14, borderWidth: 1, borderColor: t.border, padding: 14, marginTop: 14 }}>
        <Text style={{ color: t.text, fontFamily: fonts.deva, fontSize: 18 * fontScale, lineHeight: 34 * fontScale, textAlign: 'center' }}>कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।</Text>
      </View>
    </View>
  );
}
