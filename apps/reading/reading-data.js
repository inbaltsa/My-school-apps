// ============================================================
// reading-data.js  ·  "מסע הקריאה"
// ------------------------------------------------------------
// זהו הקובץ היחיד שצריך לערוך כדי לשנות תוכן:
//   • אילו אותיות במסע ובאיזה סדר
//   • בנק המילים והתמונות של כל אות (אפשר להוסיף כמה שרוצים)
//   • הרכב הקבוצות (3-4 אותיות לקבוצה)
//
// לכל אות יש מספר מילים ("words"), וכל מילה:
//   word  – המילה עם ניקוד (לתצוגה)
//   emoji – תמונה קטנה (אימוג'י)
//   audio – שם קובץ הקלטה בתיקייה letters/ .  '' = אין עדיין הקלטה,
//           ואז מושמע קול סינתטי (TTS) עד שמקליטים.  << כאן נכנסות
//           ההקלטות שתקליטו: שמים קובץ ב-letters/ וכותבים את שמו כאן.
//
// שם האות עצמה מוקלט ב-letterAudio (כבר קיים לכל האותיות).
// ============================================================

const READING_LETTERS = {
  'א': { name: 'אָלֶף', letterAudio: 'Aleph1.mp3', words: [
    { word: 'אַרְיֵה',  emoji: '🦁', audio: 'aryeh.mp3' },
    { word: 'אֹזֶן',    emoji: '👂', audio: '' },
    { word: 'אֶפְרוֹחַ', emoji: '🐥', audio: '' },
    { word: 'אֶצְבַּע',  emoji: '👆', audio: '' },
  ]},
  'ב': { name: 'בֵּית', letterAudio: 'beit.mp3', words: [
    { word: 'בַּרְוָז', emoji: '🦆', audio: 'barvaz.mp3' },
    { word: 'בַּיִת',   emoji: '🏠', audio: '' },
    { word: 'בָּנָנָה', emoji: '🍌', audio: '' },
    { word: 'בַּלּוֹן', emoji: '🎈', audio: '' },
  ]},
  'ג': { name: 'גִּימֶל', letterAudio: 'gimel_1.mp3', words: [
    { word: 'גָּמָל',    emoji: '🐪', audio: 'gamal.mp3' },
    { word: 'גְּלִידָה', emoji: '🍦', audio: '' },
    { word: 'גֶּזֶר',    emoji: '🥕', audio: '' },
    { word: 'גִּיטָרָה', emoji: '🎸', audio: '' },
  ]},
  'ד': { name: 'דָּלֶת', letterAudio: 'dalet_1.mp3', words: [
    { word: 'דֹּב',   emoji: '🐻', audio: 'dov.mp3' },
    { word: 'דָּג',   emoji: '🐟', audio: '' },
    { word: 'דֶּלֶת', emoji: '🚪', audio: '' },
    { word: 'דֶּגֶל', emoji: '🚩', audio: '' },
  ]},
  'ה': { name: 'הֵא', letterAudio: 'hei_1.mp3', words: [
    { word: 'הַר',            emoji: '⛰️', audio: 'har.mp3' },
    { word: 'הִיפּוֹפּוֹטָם', emoji: '🦛', audio: '' },
    { word: 'הֶלִיקוֹפְּטֶר', emoji: '🚁', audio: '' },
  ]},
  'ו': { name: 'וָו', letterAudio: 'vav_1.mp3', words: [
    { word: 'וֶרֶד',   emoji: '🌹', audio: 'vered.mp3' },
    { word: 'וָו',     emoji: '🪝', audio: '' },
  ]},
  'ז': { name: 'זַיִן', letterAudio: 'zain_1.mp3', words: [
    { word: 'זֶבְּרָה', emoji: '🦓', audio: 'zebra.mp3' },
    { word: 'זְאֵב',   emoji: '🐺', audio: '' },
    { word: 'זְבוּב',  emoji: '🪰', audio: '' },
    { word: 'זַיִת',   emoji: '🫒', audio: '' },
  ]},
  'ח': { name: 'חֵית', letterAudio: 'chet_1.mp3', words: [
    { word: 'חָתוּל',    emoji: '🐱', audio: 'chatul.mp3' },
    { word: 'חַדְקֶרֶן', emoji: '🦄', audio: '' },
    { word: 'חֻלְצָה',   emoji: '👕', audio: '' },
  ]},
  'ט': { name: 'טֵית', letterAudio: 'tet.mp3', words: [
    { word: 'טְרַקְטוֹר', emoji: '🚜', audio: 'traktor.mp3' },
    { word: 'טַוָּס',    emoji: '🦚', audio: '' },
    { word: 'טִירָה',    emoji: '🏰', audio: '' },
    { word: 'טֶלֶפוֹן',  emoji: '📞', audio: '' },
  ]},
  'י': { name: 'יוֹד', letterAudio: 'yud.mp3', words: [
    { word: 'יַנְשׁוּף', emoji: '🦉', audio: 'yanshuf.mp3' },
    { word: 'יָד',      emoji: '✋', audio: '' },
    { word: 'יָרֵחַ',   emoji: '🌙', audio: '' },
    { word: 'יַלְדָּה',  emoji: '👧', audio: '' },
  ]},
  'כ': { name: 'כַּף', letterAudio: 'chaf_1.mp3', words: [
    { word: 'כֶּלֶב',  emoji: '🐶', audio: 'kelev.mp3' },
    { word: 'כּוֹבַע', emoji: '🧢', audio: '' },
    { word: 'כּוֹכָב', emoji: '⭐', audio: '' },
    { word: 'כַּדּוּר', emoji: '⚽', audio: '' },
  ]},
  'ל': { name: 'לָמֶד', letterAudio: 'lamed.mp3', words: [
    { word: 'לֵיצָן',    emoji: '🤡', audio: 'leitzan.mp3' },
    { word: 'לִימוֹן',   emoji: '🍋', audio: '' },
    { word: 'לֵב',       emoji: '❤️', audio: '' },
    { word: 'לִוְיָתָן',  emoji: '🐋', audio: '' },
    { word: 'לֶחֶם',     emoji: '🥖', audio: '' },
  ]},
  'מ': { name: 'מֵם', letterAudio: 'mem_1.mp3', words: [
    { word: 'מְכוֹנִית', emoji: '🚗', audio: 'mechonit.mp3' },
    { word: 'מֶלֶךְ',    emoji: '🤴', audio: '' },
    { word: 'מַפְתֵּחַ',  emoji: '🔑', audio: '' },
    { word: 'מִטְרִיָּה', emoji: '☔', audio: '' },
  ]},
  'נ': { name: 'נוּן', letterAudio: 'nun.mp3', words: [
    { word: 'נָחָשׁ', emoji: '🐍', audio: 'nachash.mp3' },
    { word: 'נֵר',   emoji: '🕯️', audio: '' },
    { word: 'נַעַל',  emoji: '👟', audio: '' },
    { word: 'נָמֵר',  emoji: '🐆', audio: '' },
  ]},
  'ס': { name: 'סָמֶךְ', letterAudio: 'samech.mp3', words: [
    { word: 'סוּס',    emoji: '🐴', audio: 'sus.mp3' },
    { word: 'סֻלָּם',   emoji: '🪜', audio: '' },
    { word: 'סְפִינָה', emoji: '🚢', audio: '' },
    { word: 'סֵפֶר',   emoji: '📚', audio: '' },
  ]},
  'ע': { name: 'עַיִן', letterAudio: 'ain.mp3', words: [
    { word: 'עַכְבָּר', emoji: '🐭', audio: 'achbar.mp3' },
    { word: 'עֵץ',     emoji: '🌳', audio: '' },
    { word: 'עֵנָב',   emoji: '🍇', audio: '' },
    { word: 'עַיִן',   emoji: '👁️', audio: '' },
  ]},
  'פ': { name: 'פֵּא', letterAudio: 'peh_1.mp3', words: [
    { word: 'פִּיל',     emoji: '🐘', audio: 'pil.mp3' },
    { word: 'פַּרְפַּר',  emoji: '🦋', audio: '' },
    { word: 'פֶּרַח',    emoji: '🌸', audio: '' },
    { word: 'פִּיצָה',   emoji: '🍕', audio: '' },
  ]},
  'צ': { name: 'צָדִי', letterAudio: 'tzadik_1.mp3', words: [
    { word: 'צָב',       emoji: '🐢', audio: 'tzav.mp3' },
    { word: 'צִפּוֹר',   emoji: '🐦', audio: '' },
    { word: 'צְפַרְדֵּעַ', emoji: '🐸', audio: '' },
    { word: 'צֶבַע',     emoji: '🎨', audio: '' },
  ]},
  'ק': { name: 'קוּף', letterAudio: 'kuf.mp3', words: [
    { word: 'קוֹף',    emoji: '🐒', audio: 'kof.mp3' },
    { word: 'קֶשֶׁת',   emoji: '🌈', audio: '' },
    { word: 'קַרְנַף',  emoji: '🦏', audio: '' },
    { word: 'קֻפְסָה',  emoji: '📦', audio: '' },
  ]},
  'ר': { name: 'רֵישׁ', letterAudio: 'reish.mp3', words: [
    { word: 'רַכֶּבֶת', emoji: '🚆', audio: 'rakevet.mp3' },
    { word: 'רוֹבּוֹט', emoji: '🤖', audio: '' },
    { word: 'רַמְזוֹר', emoji: '🚦', audio: '' },
    { word: 'רוּחַ',   emoji: '🌬️', audio: '' },
  ]},
  'ש': { name: 'שִׁין', letterAudio: 'shin.mp3', words: [
    { word: 'שֶׁמֶשׁ',   emoji: '☀️', audio: 'shemesh.mp3' },
    { word: 'שָׁעוֹן',   emoji: '⌚', audio: '' },
    { word: 'שׁוֹקוֹלָד', emoji: '🍫', audio: '' },
    { word: 'שֶׁלֶג',    emoji: '❄️', audio: '' },
  ]},
  'ת': { name: 'תָּו', letterAudio: 'taf_1.mp3', words: [
    { word: 'תַּפּוּחַ', emoji: '🍎', audio: 'tapuach.mp3' },
    { word: 'תּוּת',    emoji: '🍓', audio: '' },
    { word: 'תַּפּוּז',  emoji: '🍊', audio: '' },
    { word: 'תֻּכִּי',   emoji: '🦜', audio: '' },
  ]},
};

// עוד מילים מ-word-bank-extra.js (אם נטען) — לפי האות הראשונה, בלי כפילויות
(function () {
  const strip = w => (w || '').replace(/[\u0591-\u05C7]/g, '');
  (window.G1_EXTRA_WORDS || []).forEach(x => {
    const d = READING_LETTERS[strip(x.word)[0]];
    if (!d || d.words.some(w => strip(w.word) === strip(x.word))) return;
    d.words.push({ word: x.word, emoji: x.emoji, audio: '' });
  });
})();

// --- הקבוצות של המסע (סדר מומלץ) ---
// כל קבוצה = 3-4 אותיות. הסדר כאן = סדר ההתקדמות במפה.
const READING_GROUPS = [
  { id: 'g1', name: 'קבוצה 1', emoji: '🌱', letters: ['א', 'ש', 'מ', 'ל'] },
  { id: 'g2', name: 'קבוצה 2', emoji: '🌼', letters: ['ב', 'ו', 'ת', 'ה'] },
  { id: 'g3', name: 'קבוצה 3', emoji: '🍎', letters: ['ד', 'ר', 'נ', 'י'] },
  { id: 'g4', name: 'קבוצה 4', emoji: '🚀', letters: ['ג', 'ח', 'כ', 'ק'] },
  { id: 'g5', name: 'קבוצה 5', emoji: '🌊', letters: ['ס', 'ע', 'צ'] },
  { id: 'g6', name: 'קבוצה 6', emoji: '🏆', letters: ['פ', 'ז', 'ט'] },
];

// --- משפטי עידוד (נאמרים במסך הסיום) ---
// אפשר להקליט אותם באולפן; המנוע יגריל אחד מההקלטות הקיימות.
// key = מזהה קבוע להקלטה; text = מה שנאמר (וגם גיבוי קולי סינתטי).
// לכל משפט יש נוסח נקבה (f) וזכר (m). neutral=true → זהה לשני המגדרים
// (אפשר להשמיע הקלטה של המשפחה לכל ילד/ה). משפטים מגדריים מוקלטים בקול
// המשפחה (נקבה) — לבנים יושמע הנוסח בזכר בקול סינתטי.
const READING_PHRASES = [
  { key: 'perfect',   f: 'מושלם!',           m: 'מושלם!',           neutral: true },
  { key: 'great',     f: 'כל הכבוד!',        m: 'כל הכבוד!',        neutral: true },
  { key: 'done',      f: 'יופי, סיימת!',     m: 'יופי, סיימת!',     neutral: true },
  { key: 'excellent', f: 'מצוין!',           m: 'מצוין!',           neutral: true },
  { key: 'wow',       f: 'וואו, איזה יופי!', m: 'וואו, איזה יופי!', neutral: true },
  { key: 'nice',      f: 'עבודה יפה!',       m: 'עבודה יפה!',       neutral: true },
  { key: 'champ',     f: 'את אלופה!',        m: 'אתה אלוף!' },
  { key: 'go',        f: 'קדימה, את יכולה!', m: 'קדימה, אתה יכול!' },
];

// --- עזרי מילים ---
function letterWords(char) {
  const d = READING_LETTERS[char];
  return (d && d.words) || [];
}
function primaryWord(char) {
  const w = letterWords(char);
  return w[0] || { word: char, emoji: '❓', audio: '' };
}
function pickWord(char) {
  const w = letterWords(char);
  return w.length ? w[Math.floor(Math.random() * w.length)] : primaryWord(char);
}

// --- בניית רשימת התחנות של המסע ---
function buildReadingStations() {
  const TYPE_META = {
    meet: { title: 'הכרת האות', emoji: '👋' },
    write: { title: 'כתיבת האות', emoji: '✍️' },
    sound: { title: 'צליל פותח', emoji: '🔤' },
    hunt: { title: 'ציד האותיות', emoji: '🔍' },
    hear: { title: 'איזו אות שמעת?', emoji: '👂' },
    memory: { title: 'זיכרון', emoji: '🧩' },
    quiz: { title: 'מסע האוצרות', emoji: '💎' },
  };
  const stations = [];
  READING_GROUPS.forEach(group => {
    const L = group.letters.slice();
    // סדר התחנות בקבוצה: היכרות → ציד → מה שמעת → צליל פותח → זיכרון → סיכום → כתיבה
    stations.push({ id: `${group.id}_meet`, type: 'meet', groupId: group.id, groupName: group.name,
      title: TYPE_META.meet.title, emoji: TYPE_META.meet.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_hunt`, type: 'hunt', groupId: group.id, groupName: group.name,
      title: TYPE_META.hunt.title, emoji: TYPE_META.hunt.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_hear`, type: 'hear', groupId: group.id, groupName: group.name,
      title: TYPE_META.hear.title, emoji: TYPE_META.hear.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_sound`, type: 'sound', groupId: group.id, groupName: group.name,
      title: TYPE_META.sound.title, emoji: TYPE_META.sound.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_memory`, type: 'memory', groupId: group.id, groupName: group.name,
      title: TYPE_META.memory.title, emoji: TYPE_META.memory.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_write`, type: 'write', groupId: group.id, groupName: group.name,
      title: TYPE_META.write.title, emoji: TYPE_META.write.emoji, letters: L.slice() });
    stations.push({ id: `${group.id}_quiz`, type: 'quiz', groupId: group.id, groupName: group.name,
      title: TYPE_META.quiz.title, emoji: TYPE_META.quiz.emoji, isBoss: true, letters: L.slice() });
  });

  // --- האתגר הגדול: שלבי סיכום שמערבבים את כל האותיות ---
  // בכל שלב מוגרלות אותיות אחרות מכל האלף-בית (mixed), והזיכרון מכסה את כולן (full).
  const ALL = READING_GROUPS.reduce((a, g) => a.concat(g.letters), []);
  const F = 'final', FN = 'האתגר הגדול';
  stations.push({ id: 'final_sound', type: 'sound', mixed: true, groupId: F, groupName: FN,
    title: 'צליל פותח — הכל', emoji: '🔤', letters: ALL.slice() });
  stations.push({ id: 'final_hunt', type: 'hunt', mixed: true, groupId: F, groupName: FN,
    title: 'ציד האותיות — הכל', emoji: '🔍', letters: ALL.slice() });
  stations.push({ id: 'final_hear', type: 'hear', mixed: true, groupId: F, groupName: FN,
    title: 'איזו אות שמעת — הכל', emoji: '👂', letters: ALL.slice() });
  stations.push({ id: 'final_memory', type: 'memory', full: true, groupId: F, groupName: FN,
    title: 'זיכרון — כל האותיות', emoji: '🧩', letters: ALL.slice() });
  stations.push({ id: 'final_quiz', type: 'quiz', mixed: true, isBoss: true, groupId: F, groupName: FN,
    title: 'מסע האוצרות הגדול', emoji: '👑', letters: ALL.slice() });

  return stations;
}

const READING_STATIONS = buildReadingStations();

function lettersUpToStation(stationId) {
  const seen = [];
  for (const st of READING_STATIONS) {
    (st.letters || []).forEach(l => { if (!seen.includes(l)) seen.push(l); });
    if (st.id === stationId) break;
  }
  return seen;
}

// ============================================================
// כיתה א' — סטים קצרים לפי הסדר של המורה
// ------------------------------------------------------------
// כל סט = כמה מסלולים קצרים שמשתמשים באותו סט משחקים של המסע
// הגדול, בלי לגעת במשחקים עצמם. התחנות כאן נפרדות מ-READING_STATIONS
// (המסע הגדול לא מושפע), והמשחקים מזהים אותן דרך ?station=.
//   ae = א–ה  (מזהי התחנות g1a_ נשמרו כמו שהיו, כדי לא לאבד כוכבים)
//   vy = ו–י
//   ay = חזרה על כל העשר א–י (אותיות מוגרלות בכל סיבוב)
//   ka = כ–ע · pt = פ–ת (סטים מוכנים, אם יהיה צורך להתמקד)
//   mix = כל 22 האותיות: בכל פתיחה של משחק מוגרלות 5–6 אותיות חדשות
// עמוד המסלולים: grade1.html?set=<id>
// ============================================================
const GRADE1_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה'];

// ------------------------------------------------------------
// הגרלת אותיות למשחק: בכל פתיחה של משחק מוגרלות 5–6 אותיות מתוך pool.
// מעדיפים אותיות שלא היו בהגרלה הקודמת (נשמר ב-localStorage), כדי
// שבפעם הבאה יגיעו אותיות חדשות. הגרלה רק כשהעמוד הוא משחק של הסט
// (stationId מתחיל ב-prefix), כדי שעמודים אחרים לא "ישרפו" הגרלה.
// ------------------------------------------------------------
function grade1RandomPick(pool, prefix, storeKey) {
  let here = '';
  try { here = new URLSearchParams(location.search).get('station') || ''; } catch (e) {}
  if (!here.startsWith(prefix)) return pool.slice();
  const n = Math.random() < 0.5 ? 5 : 6;
  let last = [];
  try { last = JSON.parse(localStorage.getItem(storeKey) || '[]'); } catch (e) {}
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fresh = shuffle(pool.filter(l => !last.includes(l)));
  const old = shuffle(pool.filter(l => last.includes(l)));
  const pick = fresh.concat(old).slice(0, n);
  try { localStorage.setItem(storeKey, JSON.stringify(pick)); } catch (e) {}
  return pick;
}

const GRADE1_SETS = {
  // המטרות של המורה (30.11): שיום האות + הצליל שלה. כל 22 האותיות;
  // כל משחק בוחר בעצמו כמה אותיות, ואותיות שטעו בהן חוזרות יותר.
  goals: { id: 'goals', label: 'א–ת', prefix: 'g1g_',
        letters: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'],
        back: '../../../grade-1.html',
        tracks: [
          { id: 't1', name: 'המטרות של המורה', emoji: '🎯', types: ['say', 'soundpick', 'snake'] },
        ] },
  mix: { id: 'mix', label: 'א–ת', prefix: 'g1d_', random: true,
        letters: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'],
        back: '../grade1.html?set=mix',
        tracks: [
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          // הרמה הגבוהה: בלי אות ושם כתובים — מזהים רק לפי מה ששומעים
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz', 'shop'], soundOnly: true },
        ] },
  ae: { id: 'ae', label: 'א–ה', prefix: 'g1a_', letters: ['א', 'ב', 'ג', 'ד', 'ה'],
        back: '../grade1.html',
        tracks: [
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz'] },
        ] },
  vy: { id: 'vy', label: 'ו–י', prefix: 'g1b_', letters: ['ו', 'ז', 'ח', 'ט', 'י'],
        back: '../grade1.html?set=vy',
        tracks: [
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz'] },
        ] },
  // סטים מוכנים להמשך, אם יהיה צורך להתמקד באותיות מסוימות
  ka: { id: 'ka', label: 'כ–ע', prefix: 'g1e_', letters: ['כ', 'ל', 'מ', 'נ', 'ס', 'ע'],
        back: '../grade1.html?set=ka',
        tracks: [
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz'] },
        ] },
  pt: { id: 'pt', label: 'פ–ת', prefix: 'g1f_', letters: ['פ', 'צ', 'ק', 'ר', 'ש', 'ת'],
        back: '../grade1.html?set=pt',
        tracks: [
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz'] },
        ] },
  ay: { id: 'ay', label: 'א–י', prefix: 'g1c_', review: true,
        letters: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י'],
        back: '../grade1.html?set=ay',
        tracks: [
          { id: 't1', name: 'חוזרים על הכל',  emoji: '🔁', types: ['hunt', 'hear', 'sound'] },
          { id: 't2', name: 'זיכרון ענק',     emoji: '🧠', types: ['memory', 'letterpair'] },
          { id: 't3', name: 'האלופה של א–י',  emoji: '👑', types: ['quiz'] },
        ] },
};

// "האותיות שבחרנו": ההורים בוחרים אותיות בלוח ההורים (parents.html) → Firebase grade1_letters.
// grade1.html?set=my מושך את הבחירה ושומר אותה ב-localStorage, וכל המשחקים קוראים משם (בלי Firebase).
const G1_CHOSEN_KEY = 'g1-chosen-letters';
// מתג "🎲 כל האותיות" בעמוד כיתה א': כל המשחקים עובדים עם כל 22 האותיות
const G1_ALL_KEY = 'g1-all-letters';
// לאיזו קטגוריה בעמוד כיתה א' שייך כל משחק (skills-data.js) — לכפתור החזרה
const G1_SKILL_OF = { meet: 1, hunt: 1, letterpair: 1, hear: 1, write: 1, quiz: 1, shop: 1,
                      say: 2, soundpick: 2, sound: 3, memory: 3, snake: 3 };
function grade1AllMode() { try { return localStorage.getItem(G1_ALL_KEY) === '1'; } catch (e) { return false; } }
function grade1ChosenLetters() {
  if (grade1AllMode()) return GRADE1_SETS.mix.letters.slice();
  try {
    const a = JSON.parse(localStorage.getItem(G1_CHOSEN_KEY) || '[]');
    return Array.isArray(a) ? GRADE1_SETS.mix.letters.filter(l => a.includes(l)) : [];
  } catch (e) { return []; }
}
(function () {
  const chosen = grade1ChosenLetters();
  GRADE1_SETS.my = { id: 'my', label: chosen.join(' '), prefix: 'g1h_', chosen: true, empty: chosen.length < 2,
        letters: chosen.length >= 2 ? chosen : GRADE1_SETS.ae.letters,
        back: '../../../grade-1.html',
        tracks: [
          { id: 't0', name: 'המטרות של המורה',   emoji: '🎯', types: ['say', 'soundpick', 'snake'] },
          { id: 't1', name: 'מכירים את האותיות', emoji: '🌱', types: ['meet', 'hunt', 'hear'] },
          { id: 't2', name: 'משחקים ומתרגלים',   emoji: '🎨', types: ['sound', 'memory', 'letterpair', 'write'] },
          { id: 't3', name: 'אלופי האותיות',     emoji: '🏆', types: ['quiz', 'shop'] },
        ] };
})();

// תאימות לאחור: GRADE1_TRACKS = המסלולים של א–ה
const GRADE1_TRACKS = GRADE1_SETS.ae.tracks;

function buildGrade1Stations() {
  const META = {
    meet:   { title: 'מכירים את האותיות', emoji: '👋', short: 'האותיות' },
    hunt:   { title: 'ציד האותיות',       emoji: '🔍', short: 'ציד' },
    hear:   { title: 'איזו אות שמעת?',     emoji: '👂', short: 'מה שמעת?' },
    sound:  { title: 'צליל פותח',          emoji: '🔤', short: 'צליל פותח' },
    memory: { title: 'זיכרון אות ותמונה',  emoji: '🧩', short: 'אות ותמונה' },
    letterpair: { title: 'זיכרון זוגות אותיות', emoji: '🎴', short: 'זוגות אותיות' },
    write:  { title: 'כותבים את האות',     emoji: '✍️', short: 'כתיבה' },
    quiz:   { title: 'מסע האוצרות',        emoji: '💎', short: 'אוצרות' },
    shop:   { title: 'חנות האותיות',       emoji: '🏪', short: 'חנות' },
    say:    { title: 'מה שם האות? מה הצליל שלה?', emoji: '🗣️', short: 'שם וצליל' },
    soundpick: { title: 'הצליל והאות',     emoji: '🔊', short: 'הצליל והאות' },
    snake:  { title: 'הנחש הרעב',          emoji: '🐍', short: 'נחש' },
  };
  const stations = [];
  Object.values(GRADE1_SETS).forEach(set => {
    // בסט המוגרל: הגרלה אחת לעמוד (כל התחנות באותו עמוד מקבלות אותן אותיות)
    const L = set.random ? grade1RandomPick(set.letters, set.prefix, 'g1-mix-last') : set.letters;
    set.tracks.forEach(track => {
      track.types.forEach(type => {
        const m = META[type];
        const st = {
          id: set.prefix + track.id + '_' + type,
          type, letters: L.slice(),
          title: m.title, emoji: m.emoji, short: m.short,
          setId: set.id,
          trackId: track.id, trackName: track.name, trackEmoji: track.emoji,
          soundOnly: !!track.soundOnly,
          groupName: set.random ? 'אותיות מעורבבות' : 'אותיות ' + set.label,
          isBoss: type === 'quiz',
          // כפתור הבית/המפה חוזר למסלול של הסט, לא למסע הגדול. בסט "האותיות שבחרנו" — לקטגוריה בעמוד כיתה א'
          back: set.chosen && G1_SKILL_OF[type] ? '../skills.html?c=' + G1_SKILL_OF[type] : set.back,
        };
        // בחזרה על כל העשר: אותיות מוגרלות בכל סיבוב, וזיכרון בכמה לוחות
        if (set.review) {
          if (type === 'memory' || type === 'letterpair') st.full = true;
          else st.mixed = true;
        }
        stations.push(st);
      });
    });
  });
  return stations;
}

const GRADE1_STATIONS = buildGrade1Stations();

// חשיפה גלובלית
window.READING_LETTERS = READING_LETTERS;
window.READING_PHRASES = READING_PHRASES;
window.READING_GROUPS = READING_GROUPS;
window.READING_STATIONS = READING_STATIONS;
window.letterWords = letterWords;
window.primaryWord = primaryWord;
window.pickWord = pickWord;
window.lettersUpToStation = lettersUpToStation;
window.GRADE1_LETTERS = GRADE1_LETTERS;
window.GRADE1_TRACKS = GRADE1_TRACKS;
window.GRADE1_SETS = GRADE1_SETS;
window.G1_CHOSEN_KEY = G1_CHOSEN_KEY;
window.GRADE1_STATIONS = GRADE1_STATIONS;
window.getStationById = id =>
  READING_STATIONS.find(s => s.id === id) ||
  GRADE1_STATIONS.find(s => s.id === id) ||
  null;
