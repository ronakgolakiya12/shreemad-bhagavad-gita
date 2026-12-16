// Builds src/data from scripts/source (MIT: github.com/deepakrakshit/bhagavad-gita-dataset).
// Gujarati shloka = rule-based script conversion of the Devanagari (Unicode blocks map 1:1, offset 0x180).
import fs from 'node:fs';
const NAMES = ['अर्जुनविषादयोगः','साङ्ख्ययोगः','कर्मयोगः','ज्ञानकर्मसंन्यासयोगः','कर्मसंन्यासयोगः','आत्मसंयमयोगः','ज्ञानविज्ञानयोगः','अक्षरब्रह्मयोगः','राजविद्याराजगुह्ययोगः','विभूतियोगः','विश्वरूपदर्शनयोगः','भक्तियोगः','क्षेत्रक्षेत्रज्ञविभागयोगः','गुणत्रयविभागयोगः','पुरुषोत्तमयोगः','दैवासुरसम्पद्विभागयोगः','श्रद्धात्रयविभागयोगः','मोक्षसंन्यासयोगः'];
// Homorganic nasal + virama + same-class consonant -> anusvara (सञ्जय -> संजय): standard print spelling, renders reliably in fonts.
const NAS = { 'ङ': 'कखगघ', 'ञ': 'चछजझ', 'ण': 'टठडढ', 'न': 'तथदध', 'म': 'पफबभ' };
const anu = (t) => t.replace(/([ङञणनम])्([क-धप-भ])/g, (m, n, c) => (NAS[n].includes(c) ? 'ं' + c : m));
const toGu = (s) => [...s].map((c) => { const n = c.codePointAt(0); return n >= 0x0901 && n <= 0x097f && n !== 0x964 && n !== 0x965 ? String.fromCodePoint(n + 0x180) : c; }).join('');
const clean = (s) => s.replace(/\s*\|\|?\s*/g, ' । ').trim();
// Gujarati meaning: machine translation of the Hindi meaning, pending human review (scripts/gu/part-*.json).
const GU = {};
if (fs.existsSync('scripts/gu')) for (const f of fs.readdirSync('scripts/gu')) Object.assign(GU, JSON.parse(fs.readFileSync('scripts/gu/' + f, 'utf8')));
const index = []; let total = 0;
for (let n = 1; n <= 18; n++) {
  const p = String(n).padStart(2, '0');
  const src = JSON.parse(fs.readFileSync(`scripts/source/chapter_${p}.json`, 'utf8'));
  const shlokas = src.verses.map((v) => ({
    id: `${n}-${v.verse_number}`,
    shlokaNumber: v.verse_number,
    sanskrit: anu(v.sanskrit.devanagari.trim()),
    gujaratiShloka: toGu(anu(v.sanskrit.devanagari.trim())),
    hindiExplanation: anu(`${v.hindi.translation.trim()}\n\n${v.hindi.explanation.trim()}`),
    gujaratiExplanation: GU[`${n}-${v.verse_number}`] ?? '',
    englishExplanation: `${v.english.translation.trim()}\n\n${v.english.explanation.trim()}`,
  }));
  if (shlokas.length !== src.total_verses) throw new Error('count mismatch ch' + n);
  total += shlokas.length;
  fs.writeFileSync(`src/data/chapters/chapter-${p}.json`, JSON.stringify({ chapterNumber: n, chapterNameSanskrit: NAMES[n - 1], totalShlokas: shlokas.length, shlokas }));
  index.push({ chapterNumber: n, chapterNameSanskrit: NAMES[n - 1], totalShlokas: shlokas.length });
}
if (total !== 700) throw new Error('total ' + total);
fs.writeFileSync('src/data/chapters.json', JSON.stringify(index, null, 2));
console.log('ok', total);
