export type ChapterMeta = { chapterNumber: number; chapterNameSanskrit: string; totalShlokas: number };
export type Shloka = {
  id: string;
  shlokaNumber: number;
  sanskrit: string;
  gujaratiShloka: string;
  hindiExplanation: string;
  gujaratiExplanation: string;
  englishExplanation: string;
};
export type Chapter = ChapterMeta & { shlokas: Shloka[] };
export type ThemeMode = 'system' | 'light' | 'dark';
export type Ref = { chapter: number; shloka: number };
