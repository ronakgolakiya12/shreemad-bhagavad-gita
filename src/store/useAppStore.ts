import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Lang } from '../i18n/strings';
import type { Ref, ThemeMode } from '../types';

type State = {
  hydrated: boolean;
  themeMode: ThemeMode;
  language: Lang;
  setLanguage: (l: Lang) => void;
  fontScale: number;
  bookmarks: string[]; // "chapter-shloka"
  history: Ref[];
  lastRead: Ref | null;
  setThemeMode: (m: ThemeMode) => void;
  setFontScale: (n: number) => void;
  toggleBookmark: (id: string) => void;
  addHistory: (r: Ref) => void;
  clearHistory: () => void;
  clearBookmarks: () => void;
};

export const useAppStore = create<State>()(
  persist(
    (set) => ({
      hydrated: false,
      themeMode: 'system',
      language: 'en',
      setLanguage: (language) => set({ language }),
      fontScale: 1,
      bookmarks: [],
      history: [],
      lastRead: null,
      setThemeMode: (themeMode) => set({ themeMode }),
      setFontScale: (n) => set({ fontScale: Math.min(1.6, Math.max(0.8, Math.round(n * 10) / 10)) }),
      toggleBookmark: (id) => set((s) => ({ bookmarks: s.bookmarks.includes(id) ? s.bookmarks.filter((b) => b !== id) : [id, ...s.bookmarks] })),
      addHistory: (r) =>
        set((s) => ({
          lastRead: r,
          history: [r, ...s.history.filter((h) => h.chapter !== r.chapter || h.shloka !== r.shloka)].slice(0, 100),
        })),
      clearHistory: () => set({ history: [], lastRead: null }),
      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'gita-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ language, themeMode, fontScale, bookmarks, history, lastRead }) => ({ themeMode, fontScale, bookmarks, history, lastRead }),
      onRehydrateStorage: () => () => useAppStore.setState({ hydrated: true }),
    },
  ),
);
