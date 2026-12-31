// ==============================================
// chosen-letters.js — "האותיות שבחרנו" לכיתה א'
// ההורים בוחרים אותיות בלוח ההורים (parents.html → Firebase grade1_letters, קריאה ציבורית).
// כאן: קריאה מהירה מהמכשיר (localStorage), ורענון מ-Firebase ב-REST עם טוקן App Check.
// גם עמוד כיתה א' (firebase-homework.js) שומר את הבחירה במכשיר בכל כניסה.
//
//   ChosenLetters.active()   → true אם בכתובת יש ?set=my
//   ChosenLetters.get()      → המערך השמור במכשיר (יכול להיות ריק)
//   ChosenLetters.refresh()  → Promise עם הבחירה העדכנית (או השמורה, אם אין רשת)
// ==============================================
(function () {
  const KEY = 'g1-chosen-letters';
  const URL = 'https://homework-barad-default-rtdb.europe-west1.firebasedatabase.app/grade1_letters.json';
  const ALL = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');

  const ALL_KEY = 'g1-all-letters';   // מתג "🎲 כל האותיות" בעמוד כיתה א'
  function allMode() { try { return localStorage.getItem(ALL_KEY) === '1'; } catch (e) { return false; } }
  function setAllMode(on) { try { if (on) localStorage.setItem(ALL_KEY, '1'); else localStorage.removeItem(ALL_KEY); } catch (e) {} syncStars(); }

  // ---- כוכבים לפי סט האותיות ----
  // הכוכבים של משחקי כיתה א' (תחנות g1h_ / g1p7_ / g1x_ ב-reading_progress_v1) שייכים לסט האותיות שבו שיחקו.
  // כשהסט מתחלף (בחירה חדשה בלוח ההורים או המתג "כל האותיות") — הכוכבים מתאפסים.
  // הכוכבים של הסט הקודם נשמרים בצד, וחוזרים אם חוזרים לאותו סט.
  const PROG = 'reading_progress_v1', SIG = 'g1-stars-sig', ARCH = 'g1-stars-archive';
  const OURS = id => /^(g1h_|g1p7_|g1x_)/.test(id);
  function signature() { return allMode() ? 'ALL' : (saved().length >= 2 ? saved().join('') : 'אבגדה'); }
  function syncStars() {
    try {
      const now = signature(), was = localStorage.getItem(SIG);
      if (was === now) return false;
      localStorage.setItem(SIG, now);
      if (was === null) return false;                  // פעם ראשונה — לא מוחקים כוכבים קיימים
      const prog = JSON.parse(localStorage.getItem(PROG) || '{}') || {};
      const arch = JSON.parse(localStorage.getItem(ARCH) || '{}') || {};
      const old = {};
      Object.keys(prog).forEach(id => { if (OURS(id)) { old[id] = prog[id]; delete prog[id]; } });
      arch[was] = old;
      Object.assign(prog, arch[now] || {});
      localStorage.setItem(PROG, JSON.stringify(prog));
      localStorage.setItem(ARCH, JSON.stringify(arch));
      return true;
    } catch (e) { return false; }
  }
  function clean(a) { return Array.isArray(a) ? ALL.filter(l => a.includes(l)) : []; }
  // הבחירה שלפיה משחקים: כל האותיות אם המתג דלוק, אחרת הבחירה מלוח ההורים
  function get() {
    if (allMode()) return ALL.slice();
    return saved();
  }
  function saved() {
    try { return clean(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return []; }
  }
  // מאז שהופעלה אכיפת App Check על ה-Realtime Database, קריאה בלי טוקן נדחית
  // (401 "Missing appcheck token"). לכן קודם מבקשים טוקן App Check (reCAPTCHA v3),
  // ושולחים אותו בכותרת X-Firebase-AppCheck. בלי רשת / בלי טוקן — הבחירה השמורה במכשיר.
  const SDK = 'https://www.gstatic.com/firebasejs/12.19.0/';
  let tokenPromise = null, lastError = '';
  function appCheckToken() {
    if (!tokenPromise) {
      tokenPromise = Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-app-check.js')])
        .then(([fa, fc]) => {
          const app = fa.getApps().find(a => a.name === 'chosen-letters') || fa.initializeApp({
            apiKey: 'AIzaSyAi0YrEfLEr7GK2VRjJ9FOuhz4066_7T5M',
            authDomain: 'homework-barad.firebaseapp.com',
            databaseURL: 'https://homework-barad-default-rtdb.europe-west1.firebasedatabase.app',
            projectId: 'homework-barad',
            appId: '1:324035760311:web:2b9793e3924cc2840a3d32'
          }, 'chosen-letters');
          const ac = fc.initializeAppCheck(app, {
            provider: new fc.ReCaptchaV3Provider('6Lc3ybEsAAAAAJpdWESSOGNXCqW764S9qIpsbc0k'),
            isTokenAutoRefreshEnabled: false
          });
          return fc.getToken(ac, false).then(r => r.token);
        })
        .catch(e => { lastError = 'App Check: ' + (e && (e.code || e.message) || e); return null; });
    }
    return tokenPromise;
  }
  function refresh() {
    return appCheckToken()
      .then(token => fetch(URL, { cache: 'no-store', headers: token ? { 'X-Firebase-AppCheck': token } : {} }))
      .then(r => { if (!r.ok) { lastError = (lastError ? lastError + ' | ' : '') + 'HTTP ' + r.status; return null; } lastError = ''; return r.json(); })
      .then(v => {
        if (!v || !Array.isArray(v.letters)) return get();
        const fresh = clean(v.letters);
        let changed = false;
        try { changed = localStorage.getItem(KEY) !== JSON.stringify(fresh); localStorage.setItem(KEY, JSON.stringify(fresh)); } catch (e) {}
        syncStars();
        if (changed) window.dispatchEvent(new Event('chosen-letters-changed'));
        return allMode() ? ALL.slice() : fresh;
      })
      .catch(e => { lastError = (lastError ? lastError + ' | ' : '') + (e && e.message || e); return get(); });
  }
  function active() {
    try { return new URLSearchParams(location.search).get('set') === 'my'; } catch (e) { return false; }
  }
  syncStars();
  window.ChosenLetters = { get, saved, refresh, active, allMode, setAllMode, syncStars, ALL, lastError: () => lastError };
})();
