# श्रीमद्भगवद्गीता — Offline Bhagavad Gita App

100% offline React Native (Expo + TypeScript + Expo Router + Zustand) app: 18 chapters, 700 shlokas, bundled locally. No API, no login.

- Chapters (Sanskrit) → chapter screen with **श्लोक / श्लोक सूची** tabs on one screen → shloka detail (Sanskrit, Gujarati script, Hindi, Gujarati, English)
- App language: English (default), हिन्दी, ગુજરાતી (Settings → Language)
- Bookmarks, reading history, continue reading, daily shloka, search (`2.47` or Sanskrit text), font size, light/dark, share/copy, 

## Run
```
npm install
npx expo start
```

## Data
`scripts/build-data.mjs` builds `src/data/` from `scripts/source/` (MIT: [deepakrakshit/bhagavad-gita-dataset](https://github.com/deepakrakshit/bhagavad-gita-dataset)). Gujarati-script shloka is a rule-based script conversion of the Devanagari text. Totals are asserted (700).

**Needs review before release:**
- Gujarati explanation (`scripts/gu/`) is an AI translation of the Hindi verse meaning (700/700) and has NOT been proofread.
- Hindi/English commentary comes from the dataset and should be reviewed by a scholar.
- Splash image is AI-generated artwork (`src/assets/images/krishna-arjuna-splash.png`); replace with licensed art if preferred.
- Sanskrit/Hindi text uses anusvara spelling (संजय) instead of ञ्ज/ण्ड conjuncts for reliable font rendering.
