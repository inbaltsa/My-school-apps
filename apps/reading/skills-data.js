// ============================================================
// skills-data.js — ארבע הקטגוריות של משחקי האותיות בכיתה א' (לפי המטרות של המורה)
// ------------------------------------------------------------
// עמוד כיתה א' מציג 4 אריחים (צבע לכל קטגוריה), ו-skills.html?c=N מציג את
// המשחקים של קטגוריה N כמסלול מהקל לקשה. כל המשחקים עובדים עם "האותיות שבחרנו".
//   file — יחסית ל-apps/reading/ ·  st — מזהה התחנה (לכוכבים ולכתובת) · pid — מזהה כוכבים למשחק בלי תחנה
// משחק חדש: מוסיפים שורה כאן, ובסוג החדש גם את הקטגוריה ב-G1_SKILL_OF
// (reading-data.js / phono-data.js), כדי שכפתור הבית יחזור לקטגוריה.
// ============================================================
const G1_SKILLS = [
  { id: 1, emoji: '🔤', title: 'מכירים את האות', sub: 'השם של האות והצורה שלה',
    color: '#ef6c00', light: '#fff3e0', mid: '#ffcc80',
    games: [
      { st: 'g1h_t1_meet',       file: 'games/meet.html',           emoji: '👋', title: 'מכירים את האותיות', desc: 'רואים אות ושומעים את השם שלה' },
      { st: 'g1h_t1_hunt',       file: 'games/hunt.html',           emoji: '🔍', title: 'ציד האותיות',       desc: 'מוצאים את האות בין הרבה אותיות' },
      { st: 'g1h_t2_letterpair', file: 'games/memory-letters.html', emoji: '🎴', title: 'זיכרון זוגות',       desc: 'מוצאים שתי אותיות זהות' },
      { st: 'g1h_t1_hear',       file: 'games/hear.html',           emoji: '👂', title: 'איזו אות שמעת?',    desc: 'שומעים שם של אות ובוחרים אותה' },
      { st: 'g1h_t2_write',      file: 'games/write.html',          emoji: '✍️', title: 'כותבים את האות',     desc: 'כותבים עם האצבע לפי הסדר' },
      { st: 'g1h_t3_quiz',       file: 'games/quiz.html',           emoji: '💎', title: 'מסע האוצרות',       desc: 'אתגר: מזהים אותיות ואוספים אוצרות' },
      { st: 'g1h_t3_shop',       file: 'games/shop.html',           emoji: '🏪', title: 'חנות האותיות',      desc: 'האלופה: קונים בחנות לפי האות' },
    ] },
  { id: 2, emoji: '🔊', title: 'הצליל של האות', sub: 'איך האות נשמעת',
    color: '#1e88e5', light: '#e3f2fd', mid: '#90caf9',
    games: [
      { st: 'g1h_t0_say',        file: 'games/say.html',            emoji: '🗣️', title: 'שם וצליל',          desc: 'אומרים בקול את השם ואת הצליל, ובודקים' },
      { st: 'g1h_t0_soundpick',  file: 'games/soundpick.html',      emoji: '🔊', title: 'הצליל והאות',       desc: 'שומעים צליל ובוחרים אות, ולהפך' },
    ] },
  { id: 3, emoji: '🐍', title: 'באיזו אות מתחילה המילה', sub: 'שומעים מילה ומוצאים את האות שלה',
    color: '#2e7d32', light: '#e8f5e9', mid: '#a5d6a7',
    games: [
      { st: 'g1h_t2_sound',      file: 'games/sound.html',          emoji: '🔤', title: 'צליל פותח',          desc: 'באיזו אות מתחילה התמונה?' },
      { st: 'g1h_t2_memory',     file: 'games/memory.html',         emoji: '🧩', title: 'זיכרון אות ותמונה',  desc: 'מתאימים אות לתמונה שמתחילה בה' },
      { st: null, pid: 'g1x_cat', file: '../hebrew/cat_catcher.html?set=my',  emoji: '🐱', title: 'החתול התופס', desc: 'תופסים את האות שבה מתחילה התמונה' },
      { st: null, pid: 'g1x_bubbles', file: '../hebrew/magic_bubbles.html?set=my', emoji: '🫧', title: 'בועות הקסם', desc: 'מפוצצים את הבועה עם האות הנכונה' },
      { st: 'g1p7_catch',        file: 'phono-games/initial.html',  emoji: '🏭', title: 'מפעל המיון',         desc: 'תופסים רק תמונות שמתחילות בצליל' },
      { st: 'g1h_t0_snake',      file: 'games/snake.html',          emoji: '🐍', title: 'הנחש הרעב',          desc: 'הנחש אוכל רק דברים שמתחילים באות' },
    ] },
  { id: 4, emoji: '👂', title: 'משחקי אוזן', sub: 'הברות, חרוזים וצלילים בתוך המילה — בלי אותיות',
    color: '#8e24aa', light: '#f3e5f5', mid: '#ce93d8',
    games: [
      { st: 'g1p7_syll',         file: 'phono-games/syllables.html',   emoji: '🥁', title: 'מכונת ההברות',     desc: 'כמה הברות יש במילה?' },
      { st: 'g1p7_rhyme',        file: 'phono-games/rhyme-match.html', emoji: '🎵', title: 'זוגות שמתחרזים',   desc: 'מוצאים שתי מילים שמתחרזות' },
      { st: 'g1p7_rhyme2',       file: 'phono-games/rhyme.html',       emoji: '🚪', title: 'שומרי החרוזים',    desc: 'איזו מילה מתחרזת?' },
      { st: 'g1p7_odd',          file: 'phono-games/odd.html',         emoji: '🕵️', title: 'בלש הצלילים',      desc: 'איזו תמונה לא מתחילה באותו צליל?' },
      { st: 'g1p7_seg',          file: 'phono-games/segments.html',    emoji: '🧮', title: 'כמה צלילים במילה?', desc: 'לוחצים על כל צליל (סוּ·ס = 2)' },
      { st: 'g1p7_blend',        file: 'phono-games/blend.html',       emoji: '✨', title: 'קסם החיבור',       desc: 'מחברים צלילים למילה' },
    ] },
];
function g1SkillStars(g) { return window.ReadingProgress ? ReadingProgress.starsOf(g.st || g.pid) : 0; }
window.g1SkillStars = g1SkillStars;
function g1SkillHref(g) { return g.file + (g.st ? (g.file.includes('?') ? '&' : '?') + 'station=' + g.st : ''); }
window.G1_SKILLS = G1_SKILLS;
window.g1SkillHref = g1SkillHref;
