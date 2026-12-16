export type Lang = 'en' | 'hi' | 'gu';
export const LANGS: { key: Lang; native: string }[] = [
  { key: 'en', native: 'English' },
  { key: 'hi', native: 'हिन्दी' },
  { key: 'gu', native: 'ગુજરાતી' },
];

type Dict = Record<string, string>;
const en: Dict = {
  appTitle: 'Shrimad Bhagavad Gita',
  daily: 'Daily Shloka', continue: 'Continue Reading', chapter: 'Chapter', shloka: 'Shloka', totalShlokas: 'Total Shlokas',
  tabShloka: 'Shlokas', tabList: 'Shloka List',
  sanskritShloka: 'Sanskrit Shloka', gujaratiShloka: 'Gujarati Shloka', hindiExp: 'Hindi Explanation', gujaratiExp: 'Gujarati Explanation', englishExp: 'English Explanation',
  readMore: 'Read more', showLess: 'Show less', notAvailable: 'Not available yet', copied: 'Copied', saved: 'Saved to favorites', unsaved: 'Removed from favorites',
  search: 'Search', searchPlaceholder: 'Search shlokas…', searchHint: 'Type chapter.shloka (e.g. 2.47) or a Sanskrit word', noResults: 'No results',
  favTitle: 'Favorites & History', favorites: 'Favorites', history: 'History', clearHistory: 'Clear history', empty: 'Nothing here yet.',
  settings: 'Settings', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark',
  fontSize: 'Font Size', reset: 'Reset to normal', language: 'Language',
  myData: 'My Data', clearFavs: 'Remove all favorites', clearHist: 'Clear reading history', sure: 'Sure? Tap again', local: 'Everything is saved only on your phone.',
  about: 'About the app', offline: 'Fully offline · no internet needed',
  about1: '18 chapters · 700 shlokas are stored inside the app.',
  about2: 'Shlokas and Hindi/English explanations: bhagavad-gita-dataset (MIT licence).',
  about3: 'Gujarati explanation: AI translation of the Hindi meaning.',
  about4: 'The splash artwork is AI-generated.',
  version: 'Version', read: 'Read', noFavs: 'No favorites yet', noFavsHint: 'Tap the bookmark icon on any shloka to save it here.', noHist: 'No reading history', noHistHint: 'Shlokas you open will appear here.',
};
const hi: Dict = {
  appTitle: 'श्रीमद्‌भगवद्‌गीता',
  daily: 'आज का श्लोक', continue: 'पठन जारी रखें', chapter: 'अध्याय', shloka: 'श्लोक', totalShlokas: 'कुल श्लोक',
  tabShloka: 'श्लोक', tabList: 'श्लोक सूची',
  sanskritShloka: 'संस्कृत श्लोक', gujaratiShloka: 'गुजराती श्लोक', hindiExp: 'हिन्दी व्याख्या', gujaratiExp: 'गुजराती व्याख्या', englishExp: 'अंग्रेज़ी व्याख्या',
  readMore: 'विस्तार से पढ़ें', showLess: 'कम दिखाएँ', notAvailable: 'अभी उपलब्ध नहीं', copied: 'कॉपी हो गया', saved: 'प्रिय में सहेजा गया', unsaved: 'प्रिय से हटाया गया',
  search: 'खोजें', searchPlaceholder: 'श्लोक खोजें…', searchHint: 'अध्याय.श्लोक (जैसे 2.47) या संस्कृत शब्द लिखें', noResults: 'कोई परिणाम नहीं',
  favTitle: 'प्रिय व इतिहास', favorites: 'प्रिय', history: 'इतिहास', clearHistory: 'इतिहास साफ़ करें', empty: 'अभी कुछ नहीं है।',
  settings: 'सेटिंग्स', theme: 'थीम', system: 'सिस्टम', light: 'लाइट', dark: 'डार्क',
  fontSize: 'अक्षर आकार', reset: 'सामान्य करें', language: 'भाषा',
  myData: 'मेरा डेटा', clearFavs: 'सभी प्रिय श्लोक हटाएँ', clearHist: 'पठन इतिहास साफ़ करें', sure: 'पक्का? दोबारा दबाएँ', local: 'सब कुछ केवल आपके फ़ोन में सहेजा जाता है।',
  about: 'ऐप के बारे में', offline: 'पूरी तरह ऑफ़लाइन · इंटरनेट की ज़रूरत नहीं',
  about1: '१८ अध्याय · ७०० श्लोक ऐप में ही सहेजे हैं।',
  about2: 'श्लोक व हिन्दी/अंग्रेज़ी व्याख्या: bhagavad-gita-dataset (MIT licence)।',
  about3: 'गुजराती व्याख्या: हिन्दी अर्थ का AI अनुवाद।',
  about4: 'स्प्लैश चित्र AI द्वारा बनाया गया है।',
  version: 'संस्करण', read: 'पढ़ा हुआ', noFavs: 'अभी कोई प्रिय श्लोक नहीं', noFavsHint: 'किसी भी श्लोक पर बुकमार्क आइकन दबाकर उसे यहाँ सहेजें।', noHist: 'पठन इतिहास खाली है', noHistHint: 'आप जो श्लोक खोलेंगे वे यहाँ दिखेंगे।',
};
const gu: Dict = {
  appTitle: 'શ્રીમદ્ ભગવદ્ ગીતા',
  daily: 'આજનો શ્લોક', continue: 'વાંચન ચાલુ રાખો', chapter: 'અધ્યાય', shloka: 'શ્લોક', totalShlokas: 'કુલ શ્લોક',
  tabShloka: 'શ્લોક', tabList: 'શ્લોક સૂચિ',
  sanskritShloka: 'સંસ્કૃત શ્લોક', gujaratiShloka: 'ગુજરાતી શ્લોક', hindiExp: 'હિન્દી સમજૂતી', gujaratiExp: 'ગુજરાતી સમજૂતી', englishExp: 'અંગ્રેજી સમજૂતી',
  readMore: 'વધુ વાંચો', showLess: 'ઓછું બતાવો', notAvailable: 'હજી ઉપલબ્ધ નથી', copied: 'કૉપી થઈ ગયું', saved: 'પ્રિયમાં સાચવ્યું', unsaved: 'પ્રિયમાંથી હટાવ્યું',
  search: 'શોધો', searchPlaceholder: 'શ્લોક શોધો…', searchHint: 'અધ્યાય.શ્લોક (જેમ કે 2.47) અથવા સંસ્કૃત શબ્દ લખો', noResults: 'કોઈ પરિણામ નથી',
  favTitle: 'પ્રિય અને ઇતિહાસ', favorites: 'પ્રિય', history: 'ઇતિહાસ', clearHistory: 'ઇતિહાસ સાફ કરો', empty: 'હજી કંઈ નથી.',
  settings: 'સેટિંગ્સ', theme: 'થીમ', system: 'સિસ્ટમ', light: 'લાઇટ', dark: 'ડાર્ક',
  fontSize: 'અક્ષર કદ', reset: 'સામાન્ય કરો', language: 'ભાષા',
  myData: 'મારો ડેટા', clearFavs: 'બધા પ્રિય શ્લોક હટાવો', clearHist: 'વાંચન ઇતિહાસ સાફ કરો', sure: 'ખાતરી? ફરી દબાવો', local: 'બધું ફક્ત તમારા ફોનમાં જ સચવાય છે.',
  about: 'એપ વિશે', offline: 'સંપૂર્ણ ઑફલાઇન · ઇન્ટરનેટની જરૂર નથી',
  about1: '૧૮ અધ્યાય · ૭૦૦ શ્લોક એપમાં જ સચવાયેલા છે.',
  about2: 'શ્લોક અને હિન્દી/અંગ્રેજી સમજૂતી: bhagavad-gita-dataset (MIT licence).',
  about3: 'ગુજરાતી સમજૂતી: હિન્દી અર્થનો AI અનુવાદ.',
  about4: 'સ્પ્લેશ ચિત્ર AI દ્વારા બનાવેલું છે.',
  version: 'આવૃત્તિ', read: 'વાંચેલું', noFavs: 'હજી કોઈ પ્રિય શ્લોક નથી', noFavsHint: 'કોઈપણ શ્લોક પર બુકમાર્ક આઇકન દબાવી તેને અહીં સાચવો.', noHist: 'વાંચન ઇતિહાસ ખાલી છે', noHistHint: 'તમે ખોલેલા શ્લોક અહીં દેખાશે.',
};
export const DICT: Record<Lang, Dict> = { en, hi, gu };
export type Key = keyof typeof en;
