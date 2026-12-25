// ==============================================
// chosen-letters.js — "האותיות שבחרנו" לכיתה א'
// ההורים בוחרים אותיות בלוח ההורים (parents.html → Firebase grade1_letters, קריאה ציבורית).
// כאן: קריאה מהירה מהמכשיר (localStorage), ורענון מ-Firebase ב-REST (בלי SDK).
//
//   ChosenLetters.active()   → true אם בכתובת יש ?set=my
//   ChosenLetters.get()      → המערך השמור במכשיר (יכול להיות ריק)
//   ChosenLetters.refresh()  → Promise עם הבחירה העדכנית (או השמורה, אם אין רשת)
// ==============================================
(function () {
  const KEY = 'g1-chosen-letters';
  const URL = 'https://homework-barad-default-rtdb.europe-west1.firebasedatabase.app/grade1_letters.json';
  const ALL = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');

  function clean(a) { return Array.isArray(a) ? ALL.filter(l => a.includes(l)) : []; }
  function get() {
    try { return clean(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return []; }
  }
  function refresh() {
    return fetch(URL, { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(v => {
        if (!v || !Array.isArray(v.letters)) return get();
        const fresh = clean(v.letters);
        try { localStorage.setItem(KEY, JSON.stringify(fresh)); } catch (e) {}
        return fresh;
      })
      .catch(() => get());
  }
  function active() {
    try { return new URLSearchParams(location.search).get('set') === 'my'; } catch (e) { return false; }
  }
  window.ChosenLetters = { get, refresh, active, ALL };
})();
