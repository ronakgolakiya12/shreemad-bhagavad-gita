import { useAppStore } from '../store/useAppStore';
import { fonts } from '../theme';
import { DICT, type Key, type Lang } from './strings';

const DIGITS: Record<Lang, string> = { en: '0123456789', hi: '०१२३४५६७८९', gu: '૦૧૨૩૪૫૬૭૮૯' };

/** UI translations, localized digits and the matching UI font. Content (verses, explanations) is never translated here. */
export function useI18n() {
  const lang = useAppStore((s) => s.language);
  const t = (k: Key) => DICT[lang][k] ?? DICT.en[k];
  const n = (v: number | string) => String(v).replace(/\d/g, (d) => DIGITS[lang][+d]);
  // Gujarati glyphs need the Gujarati font; Noto Serif Devanagari also covers Latin and Devanagari.
  const f = lang === 'gu' ? { reg: fonts.guj, bold: fonts.gujBold } : { reg: fonts.deva, bold: fonts.devaBold };
  return { lang, t, n, f };
}
