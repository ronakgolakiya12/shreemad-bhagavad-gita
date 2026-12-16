import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, useTheme } from '../theme';

type Props = { title: string; badge?: string; text: string; kind: 'deva' | 'guj' | 'latin'; emptyNote?: string; hero?: boolean; moreLabel?: string };

/**
 * One language block. `hero` = featured Sanskrit card (navy + gold).
 * Text is "meaning\n\ncommentary": the meaning is always shown, the commentary folds behind a toggle.
 */
export function LanguageSection({ title, badge, text, kind, emptyNote, hero, moreLabel = 'विस्तार से पढ़ें' }: Props) {
  const t = useTheme();
  const scale = useAppStore((s) => s.fontScale);
  const [open, setOpen] = useState(false);
  const family = kind === 'deva' ? fonts.deva : kind === 'guj' ? fonts.guj : undefined;
  const size = (hero ? 22 : 16) * scale;
  const [main, ...rest] = text ? text.split('\n\n') : [];
  const fold = !hero && rest.length > 0;
  const line = size * (hero ? 1.8 : kind === 'latin' ? 1.55 : 1.85);

  return (
    <View style={[styles.box, hero ? { backgroundColor: '#172747', borderColor: t.gold, borderWidth: 1.5 } : { backgroundColor: t.card, borderColor: t.border, borderWidth: 1 }]}>
      <View style={[styles.head, hero && { justifyContent: 'center' }]}>
        {!hero && !!badge && (
          <View style={[styles.badge, { backgroundColor: t.accent }]}><Text style={styles.badgeText}>{badge}</Text></View>
        )}
        <Text style={{ color: hero ? t.gold : t.text, fontFamily: fonts.devaBold, fontSize: 15, lineHeight: 26 }}>{title}</Text>
      </View>
      {hero && <View style={[styles.rule, { backgroundColor: t.gold }]} />}

      {main ? (
        <>
          <Text selectable style={{ color: hero ? '#FFF8E9' : t.text, fontFamily: family, fontSize: size, lineHeight: line, textAlign: hero ? 'center' : 'left', fontWeight: !hero && kind === 'latin' ? '500' : undefined }}>{main}</Text>
          {fold && open && rest.map((p, i) => (
            <Text key={i} selectable style={{ color: t.sub, fontFamily: family, fontSize: size * 0.94, lineHeight: line, marginTop: 12 }}>{p}</Text>
          ))}
          {fold && (
            <Pressable onPress={() => setOpen(!open)} hitSlop={8} style={styles.more}>
              <Text style={{ color: t.accent, fontFamily: fonts.devaBold, fontSize: 13, lineHeight: 24 }}>{open ? 'कम दिखाएँ ▴' : `${moreLabel} ▾`}</Text>
            </Pressable>
          )}
        </>
      ) : (
        <Text style={{ color: t.sub, fontFamily: fonts.deva, fontSize: 14 }}>{emptyNote ?? '—'}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 22, padding: 20, marginBottom: 14, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  badge: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  rule: { height: 1.5, width: 44, alignSelf: 'center', borderRadius: 1, marginBottom: 12, opacity: 0.8 },
  more: { alignSelf: 'flex-start', marginTop: 10 },
});
