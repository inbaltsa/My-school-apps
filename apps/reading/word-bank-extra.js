// ============================================================
// word-bank-extra.js — עוד מילים ותמונות למשחקי האותיות והצלילים
// ------------------------------------------------------------
// נטען לפני reading-data.js ו-phono-data.js, ושניהם מצרפים את המילים
// לבנקים שלהם (READING_LETTERS לפי האות הראשונה, PHONO_WORDS לפי הצליל הפותח).
// כל מילה מופיעה אוטומטית באולפן (studio.html) להקלטה. עד שמקליטים — קול סינתטי.
//
// להוספת מילה: שורה אחת — word (עם ניקוד), emoji, syl (מספר הברות).
// בוחרים רק מילים שיש להן אימוג'י ברור (אחרת הילדה לא תזהה את התמונה).
// ============================================================
const G1_EXTRA_WORDS = [
  // א / ע
  { word: 'אֲנָנָס', emoji: '🍍', syl: 3 }, { word: 'אֹרֶז', emoji: '🍚', syl: 2 },
  { word: 'אֲבַטִּיחַ', emoji: '🍉', syl: 3 }, { word: 'אַמְבַּטְיָה', emoji: '🛁', syl: 3 },
  { word: 'אוֹפַנַּיִם', emoji: '🚲', syl: 3 }, { word: 'אַגָּס', emoji: '🍐', syl: 2 },
  { word: 'עוּגִיָּה', emoji: '🍪', syl: 3 }, { word: 'עַגְבָנִיָּה', emoji: '🍅', syl: 4 },
  { word: 'עַכָּבִישׁ', emoji: '🕷️', syl: 3 }, { word: 'עָנָן', emoji: '☁️', syl: 2 },
  { word: 'עֵז', emoji: '🐐', syl: 1 }, { word: 'עִפָּרוֹן', emoji: '✏️', syl: 3 },
  // ב
  { word: 'בַּקְבּוּק', emoji: '🍼', syl: 2 }, { word: 'בֵּיצָה', emoji: '🥚', syl: 2 },
  { word: 'בָּצָל', emoji: '🧅', syl: 2 }, { word: 'בְּרוֹקוֹלִי', emoji: '🥦', syl: 3 },
  { word: 'בַּרְבּוּר', emoji: '🦢', syl: 2 }, { word: 'בֻּבָּה', emoji: '🪆', syl: 2 },
  // ג
  { word: 'גְּבִינָה', emoji: '🧀', syl: 3 }, { word: 'גּוֹרִילָּה', emoji: '🦍', syl: 3 },
  { word: 'גֶּשֶׁם', emoji: '🌧️', syl: 2 }, { word: 'גַּרְבַּיִם', emoji: '🧦', syl: 3 },
  // ד
  { word: 'דְּבוֹרָה', emoji: '🐝', syl: 3 }, { word: 'דּוֹלְפִין', emoji: '🐬', syl: 2 },
  { word: 'דִּינוֹזָאוּר', emoji: '🦕', syl: 4 }, { word: 'דְּלַעַת', emoji: '🎃', syl: 3 },
  // ה
  { word: 'הַמְבּוּרְגֶּר', emoji: '🍔', syl: 3 },
  // ו
  { word: 'וֶסְט', emoji: '🦺', syl: 1 },
  // ז
  { word: 'זַחַל', emoji: '🐛', syl: 2 }, { word: 'זֵר', emoji: '💐', syl: 1 },
  // ח
  { word: 'חָלָב', emoji: '🥛', syl: 2 }, { word: 'חַסָּה', emoji: '🥬', syl: 2 },
  { word: 'חֲזִיר', emoji: '🐷', syl: 2 }, { word: 'חִלָּזוֹן', emoji: '🐌', syl: 3 },
  { word: 'חַמָּנִיָּה', emoji: '🌻', syl: 4 },
  // ט / ת
  { word: 'טַבַּעַת', emoji: '💍', syl: 3 }, { word: 'טֶלֶוִיזְיָה', emoji: '📺', syl: 4 },
  { word: 'תְּמָנוּן', emoji: '🐙', syl: 3 }, { word: 'תֵּה', emoji: '🍵', syl: 1 },
  { word: 'תִּינוֹק', emoji: '👶', syl: 2 }, { word: 'תִּיק', emoji: '🎒', syl: 1 },
  // י
  { word: 'יֶלֶד', emoji: '👦', syl: 2 }, { word: 'יַהֲלוֹם', emoji: '💎', syl: 3 },
  { word: 'יוֹנָה', emoji: '🕊️', syl: 2 }, { word: 'יַעַר', emoji: '🌲', syl: 2 },
  // כּ / ק
  { word: 'כִּבְשָׂה', emoji: '🐑', syl: 2 }, { word: 'כַּף', emoji: '🥄', syl: 1 },
  { word: 'כּוֹס', emoji: '🥤', syl: 1 }, { word: 'כִּסֵּא', emoji: '🪑', syl: 2 },
  { word: 'קִפּוֹד', emoji: '🦔', syl: 2 }, { word: 'קַקְטוּס', emoji: '🌵', syl: 2 },
  { word: 'קֶנְגּוּרוּ', emoji: '🦘', syl: 3 }, { word: 'קוֹקוֹס', emoji: '🥥', syl: 2 },
  { word: 'קָפֶה', emoji: '☕', syl: 2 },
  // ל
  { word: 'לָבָה', emoji: '🌋', syl: 2 }, { word: 'לֶהָבָה', emoji: '🔥', syl: 3 },
  // מ
  { word: 'מַחְשֵׁב', emoji: '💻', syl: 2 }, { word: 'מְלָפְפוֹן', emoji: '🥒', syl: 3 },
  { word: 'מִסְפָּרַיִם', emoji: '✂️', syl: 4 }, { word: 'מֵלוֹן', emoji: '🍈', syl: 2 },
  { word: 'מִכְנָסַיִם', emoji: '👖', syl: 4 },
  // נ
  { word: 'נְסִיכָה', emoji: '👸', syl: 3 }, { word: 'נֶשֶׁר', emoji: '🦅', syl: 2 },
  // ס
  { word: 'סַבְתָּא', emoji: '👵', syl: 2 }, { word: 'סְנָאִי', emoji: '🐿️', syl: 2 },
  { word: 'סַכִּין', emoji: '🔪', syl: 2 }, { word: 'סָלָט', emoji: '🥗', syl: 2 },
  { word: 'סְפוֹג', emoji: '🧽', syl: 2 },
  // פּ
  { word: 'פִּינְגְּוִין', emoji: '🐧', syl: 2 }, { word: 'פַּטִּישׁ', emoji: '🔨', syl: 2 },
  { word: 'פַּעֲמוֹן', emoji: '🔔', syl: 3 }, { word: 'פְּסַנְתֵּר', emoji: '🎹', syl: 3 },
  { word: 'פַּנָּס', emoji: '🔦', syl: 2 },
  // צ
  { word: 'צִיּוּר', emoji: '🖼️', syl: 2 }, { word: 'צַעֲצוּעַ', emoji: '🧸', syl: 3 },
  // ר
  { word: 'רָקֵטָה', emoji: '🚀', syl: 3 }, { word: 'רַדְיוֹ', emoji: '📻', syl: 2 },
  { word: 'רִקּוּד', emoji: '💃', syl: 2 },
  // שׁ
  { word: 'שׁוֹטֵר', emoji: '👮', syl: 2 },
];
window.G1_EXTRA_WORDS = G1_EXTRA_WORDS;
