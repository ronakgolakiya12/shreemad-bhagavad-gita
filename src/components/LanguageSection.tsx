import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useI18n } from '../i18n';
import { devaNudge, fonts, useTheme } from '../theme';

type Props = { title: string; badge?: string; text: string; kind: 'deva' | 'guj' | 'latin'; emptyNote?: string; hero?: boolean; center?: boolean };

/**
 * One language block. `hero` = featured Sanskrit card (navy + gold).
 * Text is "meaning\n\ncommentary": the meaning is always shown, the commentary folds behind a toggle.
 */
export function LanguageSection({ title, badge, text, kind, emptyNote, hero, center }: Props) {
  const t = useTheme();
  const { t: tr, f } = useI18n();
  const scale = useAppStore((s) => s.fontScale);
  const [open, setOpen] = useState(false);
  const family = kind === 'deva' ? fonts.deva : kind === 'guj' ? fonts.guj : undefined;
  const size = (hero ? 22 : 16) * scale;
  const [main, ...rest] = text ? text.split('\n\n') : [];
  const fold = !hero && rest.length > 0;
  const line = size * (hero ? 1.8 : kind === 'latin' ? 1.55 : 1.85);

  return (
    <View style={[styles.box, hero && { paddingTop: 34 }, hero ? { backgroundColor: '#172747', borderColor: t.gold, borderWidth: 1.5 } : { backgroundColor: t.card, borderColor: t.border, borderWidth: 1 }]}>
      <View style={[styles.head, hero && { justifyContent: 'center' }]}>
        {!hero && !!badge && (
          <View style={[styles.badge, { backgroundColor: t.accent }]}><Text style={[styles.badgeText, { fontFamily: badge === 'ગુ' ? fonts.gujBold : badge === 'हि' ? fonts.devaBold : undefined, marginTop: badge === 'ગુ' ? 0 : devaNudge.marginTop - 3 }]}>{badge}</Text></View>
        )}
        <Text style={{ color: hero ? t.gold : t.text, fontFamily: f.bold, fontSize: 15, lineHeight: 22, includeFontPadding: false, marginTop: devaNudge.marginTop - 3 }}>{title}</Text>
      </View>
      {hero && <View style={[styles.rule, { backgroundColor: t.gold }]} />}

      {main ? (
        <>
          <Text selectable style={{ color: hero ? '#FFF8E9' : t.text, fontFamily: family, fontSize: size, lineHeight: line, textAlign: hero || center ? 'center' : 'left', fontWeight: !hero && kind === 'latin' ? '500' : undefined }}>{main}</Text>
          {fold && open && rest.map((p, i) => (
            <Text key={i} selectable style={{ color: t.sub, fontFamily: family, fontSize: size * 0.94, lineHeight: line, marginTop: 12 }}>{p}</Text>
          ))}
          {fold && (
            <Pressable onPress={() => setOpen(!open)} hitSlop={8} style={styles.more}>
              <Text style={{ color: t.accent, fontFamily: f.bold, fontSize: 13, lineHeight: 24 }}>{open ? `${tr('showLess')} ▴` : `${tr('readMore')} ▾`}</Text>
            </Pressable>
          )}
        </>
      ) : (
        <Text style={{ color: t.sub, fontFamily: kind === 'guj' ? fonts.guj : fonts.deva, fontSize: 14, lineHeight: 24 }}>{emptyNote ?? tr('notAvailable')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 22, padding: 20, marginBottom: 14, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10, minHeight: 28 },
  badge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 12, lineHeight: 18, textAlign: 'center', includeFontPadding: false },
  rule: { height: 1.5, width: 44, alignSelf: 'center', borderRadius: 1, marginBottom: 12, opacity: 0.8 },
  more: { alignSelf: 'flex-start', marginTop: 10 },
});
