# श्रीमद्भगवद्गीता — Offline Bhagavad Gita App

100% offline React Native (Expo + TypeScript + Expo Router + Zustand) app: 18 chapters, 700 shlokas, bundled locally. No API, no login.

- Chapters (Sanskrit) → chapter screen with **श्लोक / श्लोक सूची** tabs on one screen → shloka detail (Sanskrit, Gujarati script, Hindi, Gujarati, English)
- Bookmarks, reading history, continue reading, daily shloka, search (`2.47` or Sanskrit text), font size, light/dark, share/copy, on-device text-to-speech

## Run
```
npm install
npx expo start
```

## Data
`scripts/build-data.mjs` builds `src/data/` from `scripts/source/` (MIT: [deepakrakshit/bhagavad-gita-dataset](https://github.com/deepakrakshit/bhagavad-gita-dataset)). Gujarati-script shloka is a rule-based script conversion of the Devanagari text. Totals are asserted (700).

**Known gaps:** Gujarati explanation has no verified source yet (UI shows a notice); splash image is a generated placeholder — replace `src/assets/images/krishna-arjuna-splash.png`. Hindi/English explanations come from the dataset and should be reviewed by a scholar before release.
