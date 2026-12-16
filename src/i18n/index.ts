import { useAppStore } from '../store/useAppStore';
import { fonts } from '../theme';
import { DICT, type Key, type Lang } from './strings';

const DIGITS: Record<Lang, string> = { en: '0123456789', hi: '०१२३४५६७८९', gu: '૦૧૨૩૪૫૬૭૮૯' };

/** UI translations, localized digits and the matching UI font. Content (verses, explanations) is never translated here. */
export function useI18n() {
  const lang = useAppStore((s) => s.language);
  const t = (k: Key) => DICT[lang][k] ?? DICT.en[k];
  const n = (v: number | string) => String(v).replace(/\d/g, (d) => DIGITS[lang][+d]);
  // Per-language UI font: Outfit (clean sans) for English, Hind Vadodara for Gujarati, Mukta for Hindi (balanced vertical metrics, so labels centre properly).
  const f = lang === 'gu' ? { reg: fonts.gu2, bold: fonts.gu2Bold } : lang === 'en' ? { reg: fonts.latin, bold: fonts.latinBold } : { reg: fonts.hi, bold: fonts.hiBold };
  return { lang, t, n, f };
}
