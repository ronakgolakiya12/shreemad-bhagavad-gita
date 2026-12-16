import chaptersIndex from '../data/chapters.json';
import type { Chapter, ChapterMeta, Ref, Shloka } from '../types';

// Metro needs static require paths, so all chapters are listed explicitly (all bundled offline).
const files: Chapter[] = [
  require('../data/chapters/chapter-01.json'), require('../data/chapters/chapter-02.json'), require('../data/chapters/chapter-03.json'),
  require('../data/chapters/chapter-04.json'), require('../data/chapters/chapter-05.json'), require('../data/chapters/chapter-06.json'),
  require('../data/chapters/chapter-07.json'), require('../data/chapters/chapter-08.json'), require('../data/chapters/chapter-09.json'),
  require('../data/chapters/chapter-10.json'), require('../data/chapters/chapter-11.json'), require('../data/chapters/chapter-12.json'),
  require('../data/chapters/chapter-13.json'), require('../data/chapters/chapter-14.json'), require('../data/chapters/chapter-15.json'),
  require('../data/chapters/chapter-16.json'), require('../data/chapters/chapter-17.json'), require('../data/chapters/chapter-18.json'),
];

export const chapters = chaptersIndex as ChapterMeta[];
export const getChapter = (n: number): Chapter | undefined => files[n - 1];
export const getShloka = (c: number, s: number): Shloka | undefined => getChapter(c)?.shlokas[s - 1];

export const key = (r: Ref) => `${r.chapter}-${r.shloka}`;
export const parseKey = (k: string): Ref => { const [chapter, shloka] = k.split('-').map(Number); return { chapter, shloka }; };

export function adjacent(r: Ref, dir: 1 | -1): Ref | null {
  const ch = getChapter(r.chapter);
  if (!ch) return null;
  const s = r.shloka + dir;
  if (s >= 1 && s <= ch.totalShlokas) return { chapter: r.chapter, shloka: s };
  const c = r.chapter + dir;
  if (c < 1 || c > 18) return null;
  return { chapter: c, shloka: dir === 1 ? 1 : getChapter(c)!.totalShlokas };
}

const DEVA = '०१२३४५६७८९';
export const deva = (n: number) => String(n).replace(/\d/g, (d) => DEVA[+d]);

export function dailyShloka(d = new Date()): Ref {
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  let i = day % 700;
  for (const c of chapters) { if (i < c.totalShlokas) return { chapter: c.chapterNumber, shloka: i + 1 }; i -= c.totalShlokas; }
  return { chapter: 1, shloka: 1 };
}

/** "2.47", "2 47", "2:47" -> reference; otherwise Sanskrit/Gujarati/Hindi substring search (max 50). */
export function search(q: string): Ref[] {
  q = q.trim();
  if (!q) return [];
  const m = q.match(/^(\d{1,2})\s*[.:\-\s]\s*(\d{1,3})$/);
  if (m) return getShloka(+m[1], +m[2]) ? [{ chapter: +m[1], shloka: +m[2] }] : [];
  const out: Ref[] = [];
  for (const c of files)
    for (const s of c.shlokas)
      if (s.sanskrit.includes(q) || s.gujaratiShloka.includes(q)) {
        out.push({ chapter: c.chapterNumber, shloka: s.shlokaNumber });
        if (out.length >= 50) return out;
      }
  return out;
}

/** First Sanskrit verse text without speaker line / verse number, for preview cards. */
export const verseText = (s: Shloka) => s.sanskrit.trim();
