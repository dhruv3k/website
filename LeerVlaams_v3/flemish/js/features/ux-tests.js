// ux-tests.js: CEFR levels for every word, a "Level" filter in every practice view, and 20-question tests.
// - Levels: Verbs use verb.lvl (A1…C1), Nouns forms.level, every other word item.level from
//   grammar/mini/ext/levels_*.js (window.MINI_LEVELS = {tab: {nl: 'A1'|'A2'|'B1'|'B2'}}).
// - Level filter: multi-select (localStorage 'leervlaams_levels', [] = all levels); wraps pickVerbExercise /
//   pickMiniExercise, so the ordinary exercises and the tests only use words at the chosen levels.
// - Tests: 📝 in every practice view (this page) and on Home (every section). A test = 20 questions, the
//   categories (sections of the page, tense groups for Verbs, pages for the mixed test) taken in turn and
//   the four question types 5 × each (✍️ Type, ✅ Choose, 🔍 Mistake, 🧩 Order; Type stands in when another
//   type can't be made). Tests 1–5 are fixed (seeded) per page + level choice, so a retake is the same
//   test and the best score is kept (localStorage 'leervlaams_tests'); 🎲 makes a new random one.
(function () {
  'use strict';
  if (typeof window.nextVerbExercise !== 'function') return;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const subst = s => (typeof substituteNames === 'function' ? substituteNames(s) : s);

  // ───────────────────────── levels ─────────────────────────
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  function applyLevels() {
    const L = window.MINI_LEVELS || {};
    Object.keys(window.MINI_TABS || {}).forEach(t => {
      const m = L[t] || {};
      (MINI_TABS[t].sections || []).forEach(s => (s.items || []).forEach(it => {
        if (!(it.forms && it.forms.level) && m[it.nl]) it.level = m[it.nl];
      }));
    });
  }
  applyLevels();
  const levelOfItem = it => (it && ((it.forms && it.forms.level) || it.level)) || '';
  const levelOfVerb = v => (v && v.lvl) || '';
  let sel = (lsGet('leervlaams_levels', []) || []).filter(l => LEVELS.indexOf(l) >= 0);
  const okItem = it => !sel.length || sel.indexOf(levelOfItem(it)) >= 0;
  const okVerb = v => !sel.length || sel.indexOf(levelOfVerb(v)) >= 0;
  const selText = () => (sel.length ? sel.join(' + ') : 'All levels');

  // the ordinary exercises follow the filter
  const origPV = window.pickVerbExercise;
  window.pickVerbExercise = function () {
    if (!sel.length) return origPV.apply(this, arguments);
    const all = VERB_DATA.verbs, sparse = new Array(all.length);
    all.forEach((v, i) => { if (v && okVerb(v)) sparse[i] = v; });
    VERB_DATA.verbs = sparse;
    try { return origPV.apply(this, arguments); } finally { VERB_DATA.verbs = all; }
  };
  const origPM = window.pickMiniExercise;
  window.pickMiniExercise = function (tab) {
    const cfg = window.MINI_TABS && MINI_TABS[tab];
    if (!sel.length || !cfg) return origPM.apply(this, arguments);
    const keep = cfg.sections;
    cfg.sections = keep.map(s => Object.assign({}, s, { items: (s.items || []).filter(okItem) }));
    try { return origPM.apply(this, arguments); } finally { cfg.sections = keep; }
  };
  const noneMsg = el => {
    const n = el && el.querySelector('.no-example');
    if (n && sel.length) n.innerHTML = 'No questions at level <b>' + esc(selText()) + '</b> on this page. Choose more levels above.';
  };
  const origNV = window.nextVerbExercise;
  window.nextVerbExercise = function () { const r = origNV.apply(this, arguments); noneMsg($('#verb-exercise-card')); return r; };
  const origNM = window.nextMiniExercise;
  window.nextMiniExercise = function (tab) { const r = origNM.apply(this, arguments); noneMsg(document.getElementById('mini-exercise-card-' + tab)); return r; };

  // how many words of each level a page has (for the menu)
  function counts(scope) {
    const c = {};
    const add = l => { if (l) c[l] = (c[l] || 0) + 1; };
    if (scope === 'verbs' || scope === 'all') VERB_DATA.verbs.forEach(v => v && add(levelOfVerb(v)));
    Object.keys(window.MINI_TABS || {}).forEach(t => {
      if (scope !== 'all' && scope !== 'mini:' + t) return;
      MINI_TABS[t].sections.forEach(s => (s.items || []).forEach(it => add(levelOfItem(it))));
    });
    return c;
  }
  function levelMenu(scope) {
    const c = counts(scope);
    return '<div class="lt-multi" data-ltscope="' + esc(scope) + '"><button type="button" class="dd-btn" aria-haspopup="true"><span class="dd-k">Level</span>' +
      '<span class="dd-v">' + esc(selText()) + '</span><i>▾</i></button><div class="dd-menu"><div class="dd-acts"><button type="button" class="dd-act" data-ltall="1">All levels</button></div>' +
      LEVELS.filter(l => c[l]).map(l => '<button type="button" class="dd-item' + (sel.indexOf(l) >= 0 ? ' sel' : '') + '" data-lv="' + l + '"><span class="dd-check">✓</span>' +
        '<span class="dd-l">' + l + '</span><span class="dd-n">' + c[l] + '</span></button>').join('') + '</div></div>';
  }
  function setLevels(list, from) {
    sel = LEVELS.filter(l => list.indexOf(l) >= 0);
    lsSet('leervlaams_levels', sel);
    $$('.lt-multi').forEach(m => {
      $('.dd-v', m).textContent = selText();
      $$('.dd-item', m).forEach(b => b.classList.toggle('sel', sel.indexOf(b.dataset.lv) >= 0));
    });
    // a new question at the new level in the view where it was changed
    const row = from && from.closest('[data-xtrow]');
    if (row) { const k = row.dataset.xtrow; if (k === 'verbs') window.nextVerbExercise(); else window.nextMiniExercise(k.slice(5)); }
    if (from && from.closest('#lt-ov')) renderStart();
  }
  document.addEventListener('click', e => {
    const m = e.target.closest && e.target.closest('.lt-multi');
    if (!m) { $$('.lt-multi.open').forEach(x => { if (!x.contains(e.target)) x.classList.remove('open'); }); return; }
    if (e.target.closest('.dd-btn')) { m.classList.toggle('open'); return; }
    const it = e.target.closest('.dd-item'), all = e.target.closest('[data-ltall]');
    if (all) setLevels([], m);
    else if (it) { const l = it.dataset.lv; setLevels(sel.indexOf(l) >= 0 ? sel.filter(x => x !== l) : sel.concat(l), m); }
  });

  // Level + Test in every practice view's row (ex-types draws the row)
  function addControls() {
    $$('.xt-row[data-xtrow]').forEach(row => {
      if ($('.lt-multi', row)) return;
      const key = row.dataset.xtrow;
      row.insertAdjacentHTML('afterbegin', levelMenu(key === 'verbs' ? 'verbs' : key));
      row.insertAdjacentHTML('beforeend', '<button type="button" class="lt-open-btn" data-lttest="' + esc(key) + '">📝 Test · 20 questions</button>');
    });
  }
  const origRender = window.renderMiniTab;
  if (typeof origRender === 'function') window.renderMiniTab = function () { const r = origRender.apply(this, arguments); addControls(); return r; };
  addControls();

  // ───────────────────────── question sources ─────────────────────────
  const VGROUPS = [
    ['Present', ['ik_pres', 'jij_pres', 'hij_pres']], ['Past', ['ik_past', 'rest_past']],
    ['Perfect', ['participle', 'perfect', 'pluperfect']], ['Future & conditional', ['future', 'conditional']],
    ['Imperative', ['imperative']], ['Passive', ['passive_pres', 'passive_past']], ['Infinitive', ['infinitive']]
  ];
  const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
  function verbCats() {
    const verbs = [];
    VERB_DATA.verbs.forEach((v, vi) => { if (v && okVerb(v)) verbs.push(vi); });
    if (!verbs.length) return [];
    return VGROUPS.map(([name, cols]) => ({
      name, src: 'verbs',
      draw(rnd) {
        for (let k = 0; k < 40; k++) {
          const vi = pick(verbs, rnd), v = VERB_DATA.verbs[vi], col = pick(cols, rnd);
          let form, sents;
          try { form = vGetForm(v, col); sents = vGetSents(v, col); } catch (e) { continue; }
          if (!form || form === '—' || !sents || !sents.length) continue;
          for (const target of vExerciseTargets(form, col)) {
            const s = sents.find(x => x && x.nl && x.nl !== '—' && locateWholeWord(subst(x.nl), target));
            if (s) return { cat: name, src: 'verbs', sent: s.nl, en: s.en, answer: target, verb: v, col,
              prompt: 'the correct form of <b>' + esc(v.nl) + '</b>', lvl: levelOfVerb(v) };
          }
        }
        return null;
      }
    }));
  }
  function miniCats(tab) {
    const cfg = MINI_TABS[tab];
    const byCat = new Map();
    (cfg.sections || []).forEach(s => {
      const name = plain(s.heading) || plain(cfg.title) || tab;
      (s.items || []).forEach(it => {
        if (!okItem(it)) return;
        const word = miniExerciseWord(it.nl);
        resolveMiniSentences(it).forEach(x => {
          if (!x || !x.nl || x.nl === '—' || !locateWholeWord(subst(x.nl), word)) return;
          if (!byCat.has(name)) byCat.set(name, []);
          byCat.get(name).push({ cat: name, src: 'mini:' + tab, tab, sent: x.nl, en: x.en, answer: word, item: it,
            prompt: 'the Dutch word for: <b>' + esc(it.en) + '</b>', lvl: levelOfItem(it) });
        });
      });
    });
    return [...byCat.entries()].map(([name, qs]) => ({ name, src: 'mini:' + tab, draw: rnd => Object.assign({}, pick(qs, rnd)) }));
  }
  function title(src) {
    if (src === 'all') return 'Every section';
    if (src === 'verbs') return 'Verbs';
    const t = src.slice(5), cfg = MINI_TABS[t];
    let name = '';
    try { name = window.UiShell && UiShell.tabInfo ? UiShell.tabInfo(t).name : ''; } catch (e) {}
    return name || plain(cfg && cfg.title) || t;
  }
  function categories(scope) {
    if (scope === 'verbs') return verbCats();
    if (scope !== 'all') return miniCats(scope.slice(5));
    // mixed: one category per page (Verbs + every word page), a random section inside it
    const srcs = ['verbs'].concat(Object.keys(MINI_TABS).map(t => 'mini:' + t));
    return srcs.map(src => {
      const inner = src === 'verbs' ? verbCats() : miniCats(src.slice(5));
      if (!inner.length) return null;
      return { name: title(src), src, draw: rnd => { const q = pick(inner, rnd).draw(rnd); if (q) q.cat = title(src) + ' › ' + q.cat; return q; } };
    }).filter(Boolean);
  }

  // ───────────────────────── building a test ─────────────────────────
  const TYPES = { type: '✍️ Type', choose: '✅ Choose', mistake: '🔍 Mistake', order: '🧩 Order' };
  function seeded(seed) {   // mulberry32
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function buildCard(q, type) {
    const id = 'lt_q';
    if (type === 'type') {
      return buildBlankExercise(q.sent, q.answer, id, 'Fill in ' + q.prompt, q.en);
    }
    const B = window.ExTypes && ExTypes.build && ExTypes.build[type];
    if (!B) return null;
    const html = B(Object.assign({ key: 'test' }, q), id);
    if (!html) return null;
    const d = document.createElement('div');
    d.innerHTML = html;
    if (d.firstElementChild) d.firstElementChild.dataset.exkey = 'test';
    return d.innerHTML;
  }
  function makeTest(scope, seed) {
    const rnd = seeded(seed);
    const R = Math.random;
    Math.random = rnd;               // option order, distractors and tile order follow the seed too
    try {
      const cats = categories(scope);
      if (!cats.length) return [];
      for (let i = cats.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cats[i], cats[j]] = [cats[j], cats[i]]; }
      const types = [];
      ['type', 'choose', 'mistake', 'order'].forEach(t => { for (let k = 0; k < 5; k++) types.push(t); });
      for (let i = types.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [types[i], types[j]] = [types[j], types[i]]; }
      const used = new Set(), out = [];
      let ci = 0;
      const tryMake = (type, cat) => {
        for (let k = 0; k < 6; k++) {
          const q = cat.draw(rnd);
          if (!q || used.has(q.sent)) continue;
          let html = null;
          try { html = buildCard(q, type); } catch (e) { console.error('ux-tests', type, e); }
          if (html) { used.add(q.sent); return Object.assign(q, { type, html }); }
        }
        return null;
      };
      for (let i = 0; i < 20; i++) {
        let made = null;
        // this slot's type in the next category in turn; other categories if it can't be made there
        for (let c = 0; c < cats.length && !made; c++) made = tryMake(types[i], cats[(ci + c) % cats.length]);
        for (let c = 0; c < cats.length && !made; c++) made = tryMake('type', cats[(ci + c) % cats.length]);
        ci++;
        if (made) out.push(made);
      }
      return out;
    } finally { Math.random = R; }
  }

  // ───────────────────────── the test sheet ─────────────────────────
  let T = null;          // {scope, n, id, qs, i, res: [{correct}], done}
  let startScope = 'all';
  let savedUpdater = null;
  const best = () => lsGet('leervlaams_tests', {}) || {};
  const testId = (scope, n) => scope + '|' + (sel.join('+') || 'all') + '|' + (window.APP ? APP.theme + '/' + APP.difficulty : '') + '|' + n;

  function sheet() {
    let ov = $('#lt-ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'lt-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
      ov.innerHTML = '<div class="lt-box"><div class="lt-head"><div class="lt-title"></div><button type="button" class="ui-icon-btn lt-x" aria-label="Close">✕</button></div>' +
        '<div class="lt-body"></div></div>';
      document.body.appendChild(ov);
    }
    ov.classList.add('open'); document.body.classList.add('lt-open');
    return ov;
  }
  function open(scope) {
    startScope = scope;
    if (!T) { try { savedUpdater = activeExerciseUpdater; } catch (e) {} }
    T = null;
    renderStart();
  }
  function close() {
    if (T && !T.done && T.res.some(r => r) && !confirm('Stop this test? Your answers so far are not saved.')) return;
    T = null;
    const ov = $('#lt-ov'); if (ov) ov.classList.remove('open');
    document.body.classList.remove('lt-open');
    try { activeExerciseUpdater = savedUpdater; } catch (e) {}
  }
  function renderStart() {
    const ov = sheet(), scope = startScope, B = best();
    T = null;
    $('.lt-title', ov).innerHTML = '📝 Tests · ' + esc(title(scope));
    let rows = '';
    for (let n = 1; n <= 5; n++) {
      const b = B[testId(scope, n)];
      rows += '<button type="button" class="lt-test-row" data-ltn="' + n + '"><span class="lt-tn">Test ' + n + '</span><span class="lt-tb">' +
        (b ? 'best ' + b.best + ' / ' + b.of + (b.best === b.of ? ' 🏆' : '') : 'not taken yet') + '</span><span class="lt-go">Start ➡</span></button>';
    }
    $('.lt-body', ov).innerHTML =
      '<p class="lt-intro">20 questions from ' + (scope === 'all' ? 'Verbs and every word page' : 'every category on this page') +
      ', 5 of each type: ✍️ type the word · ✅ choose · 🔍 find the mistake · 🧩 put the words in order.</p>' +
      '<div class="lt-lvrow">' + levelMenu(scope) + '<span class="lt-hint">Tests 1–5 stay the same for a level choice, so you can retake them.</span></div>' +
      '<div class="lt-tests">' + rows + '</div>' +
      '<button type="button" class="lt-btn lt-rand" data-ltn="r">🎲 New random test</button>';
  }
  function start(n) {
    const scope = startScope;
    const seed = n === 'r' ? (Date.now() ^ Math.floor(Math.random() * 1e9)) : hash(testId(scope, n));
    const body = $('#lt-ov .lt-body');
    body.innerHTML = '<p class="lt-intro">Making the test…</p>';
    setTimeout(() => {
      const qs = makeTest(scope, seed);
      if (!qs.length) { body.innerHTML = '<p class="lt-intro">No questions at level <b>' + esc(selText()) + '</b> here. Choose more levels.</p>' + '<div class="lt-lvrow">' + levelMenu(scope) + '</div>'; return; }
      T = { scope, n, id: n === 'r' ? null : testId(scope, n), qs, i: 0, res: qs.map(() => null), done: false };
      renderQ();
    }, 20);
  }
  function renderQ() {
    const ov = sheet(), q = T.qs[T.i], r = T.res[T.i];
    const right = T.res.filter(x => x && x.correct === true).length, wrong = T.res.filter(x => x && x.correct === false).length;
    $('.lt-title', ov).innerHTML = '📝 ' + esc(title(T.scope)) + ' · ' + (T.n === 'r' ? 'Random test' : 'Test ' + T.n);
    $('.lt-body', ov).innerHTML =
      '<div class="lt-prog"><span>Question ' + (T.i + 1) + ' of ' + T.qs.length + '</span><span class="lt-sc">✔ ' + right + ' · ✘ ' + wrong + '</span></div>' +
      '<div class="lt-bar"><i style="width:' + Math.round(100 * T.i / T.qs.length) + '%"></i></div>' +
      '<div class="lt-tags"><span>' + esc(q.cat) + '</span><span>' + TYPES[q.type] + '</span>' + (q.lvl ? '<span>' + esc(q.lvl) + '</span>' : '') + '</div>' +
      '<div class="lt-card exercise-view">' + q.html + '</div>' +
      '<div class="lt-nav"><button type="button" class="lt-btn lt-next">' + (T.i === T.qs.length - 1 ? 'See results ➡' : (r ? 'Next ➡' : 'Skip ➡')) + '</button></div>';
    try { activeExerciseUpdater = ok => answer(ok); } catch (e) {}
    const inp = $('#lt_q_input'); if (inp) inp.focus({ preventScroll: true });
    $('.lt-box', ov).scrollTop = 0;
  }
  function answer(correct) {
    if (!T || T.done || T.res[T.i]) return;
    T.res[T.i] = { correct };
    const nx = $('#lt-ov .lt-next');
    if (nx && T.i < T.qs.length - 1) nx.textContent = 'Next ➡';
    const sc = $('#lt-ov .lt-sc');
    if (sc) sc.textContent = '✔ ' + T.res.filter(x => x && x.correct === true).length + ' · ✘ ' + T.res.filter(x => x && x.correct === false).length;
    $('#lt-ov .lt-card').innerHTML !== '' && (T.qs[T.i].html = $('#lt-ov .lt-card').innerHTML);
  }
  document.addEventListener('xt:answer', e => { if (e.detail && e.detail.key === 'test') answer(e.detail.correct); });
  function next() {
    if (!T.res[T.i]) T.res[T.i] = { correct: false, skipped: true };
    if (T.i < T.qs.length - 1) { T.i++; renderQ(); } else results();
  }
  function results() {
    T.done = true;
    const ov = sheet();
    const scored = T.res.filter(r => r.correct !== null), right = scored.filter(r => r.correct).length;
    if (T.id) {
      const B = best(), b = B[T.id];
      if (!b || right / scored.length > b.best / b.of) B[T.id] = { best: right, of: scored.length, at: Date.now() };
      lsSet('leervlaams_tests', B);
    }
    const tally = key => {
      const m = new Map();
      T.qs.forEach((q, i) => {
        const k = key(q), r = T.res[i];
        if (!m.has(k)) m.set(k, [0, 0]);
        if (r.correct !== null) { m.get(k)[1]++; if (r.correct) m.get(k)[0]++; }
      });
      return [...m.entries()].map(([k, [a, b]]) => '<span class="lt-chip' + (b && a === b ? ' all' : a === 0 && b ? ' none' : '') + '">' + k + ' <b>' + a + '/' + b + '</b></span>').join('');
    };
    const missed = T.qs.map((q, i) => ({ q, r: T.res[i] })).filter(x => x.r.correct === false);
    const pct = scored.length ? Math.round(100 * right / scored.length) : 0;
    $('.lt-body', ov).innerHTML =
      '<div class="lt-result"><div class="lt-big">' + right + ' / ' + scored.length + '</div><div class="lt-pct">' + pct + '% · ' +
      (pct >= 90 ? 'Uitstekend! 🏆' : pct >= 70 ? 'Goed bezig! 👍' : pct >= 50 ? 'Bijna, nog even oefenen 💪' : 'Blijven oefenen 🌱') + '</div>' +
      (scored.length < T.qs.length ? '<div class="lt-hint">' + (T.qs.length - scored.length) + ' word-order answer(s) in another order were not scored.</div>' : '') + '</div>' +
      '<div class="lt-sub">By question type</div><div class="lt-chips">' + tally(q => TYPES[q.type]) + '</div>' +
      '<div class="lt-sub">By category</div><div class="lt-chips">' + tally(q => esc(q.cat)) + '</div>' +
      (missed.length ? '<div class="lt-sub">To look at again</div><div class="lt-missed">' + missed.map(({ q, r }) => {
        const nl = subst(q.sent), loc = locateWholeWord(nl, q.answer);
        const shown = loc ? esc(nl.slice(0, loc.index)) + '<b>' + esc(nl.substr(loc.index, loc.length)) + '</b>' + esc(nl.slice(loc.index + loc.length)) : esc(nl);
        return '<div class="lt-miss"><div class="lt-mnl">' + shown + '</div><div class="lt-men">' + esc(subst(q.en || '')) + '</div><div class="lt-mmeta">' +
          esc(q.cat) + ' · ' + TYPES[q.type] + (r.skipped ? ' · skipped' : '') + '</div></div>';
      }).join('') + '</div>' : '<p class="lt-intro">No mistakes. 🎉</p>') +
      '<div class="lt-nav">' + (T.n !== 'r' ? '<button type="button" class="lt-btn" data-ltn="' + T.n + '">↺ Retake test ' + T.n + '</button>' : '') +
      (T.n !== 'r' && T.n < 5 ? '<button type="button" class="lt-btn" data-ltn="' + (T.n + 1) + '">Test ' + (T.n + 1) + ' ➡</button>' : '') +
      '<button type="button" class="lt-btn" data-ltn="r">🎲 Random test</button><button type="button" class="lt-btn lt-back">All tests</button></div>';
    $('.lt-box', ov).scrollTop = 0;
  }

  document.addEventListener('click', e => {
    const o = e.target.closest && e.target.closest('[data-lttest]');
    if (o) { open(o.dataset.lttest); return; }
    const ov = e.target.closest && e.target.closest('#lt-ov');
    if (!ov) return;
    if (e.target === ov || e.target.closest('.lt-x')) { close(); return; }
    const s = e.target.closest('[data-ltn]');
    if (s) { start(s.dataset.ltn === 'r' ? 'r' : +s.dataset.ltn); return; }
    if (e.target.closest('.lt-next')) { next(); return; }
    if (e.target.closest('.lt-back')) { T = null; renderStart(); return; }
    // ✍️ Type: Reveal before any answer counts as wrong
    const b = e.target.closest('button');
    if (T && b && /revealBlankExercise/.test(b.getAttribute('onclick') || '')) answer(false);
  });
  document.addEventListener('keydown', e => {
    if (!$('#lt-ov.open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'Enter' && T && !T.done && T.res[T.i] && !/input/i.test(e.target.tagName)) { e.preventDefault(); next(); }
  });

  // Home: a mixed test over every section
  if (window.HomePlus && typeof HomePlus.html === 'function') {
    const origHtml = HomePlus.html;
    HomePlus.html = function () {
      return '<div class="lt-home"><div><div class="lt-home-t">📝 Test yourself</div><div class="lt-home-s">20 questions from Verbs and every word page · ' +
        esc(selText()) + '</div></div><button type="button" class="lt-btn" data-lttest="all">Start a test</button></div>' + origHtml.apply(this, arguments);
    };
  }

  // ───────────────────────── styles ─────────────────────────
  const st = document.createElement('style');
  st.id = 'ux-tests-style';
  st.textContent = `
  .xt-row { flex-wrap: wrap; max-width: 720px !important; }
  .lt-multi { position: relative; display: inline-block; }
  .lt-multi.open .dd-menu { display: block; }
  .lt-multi .dd-menu { min-width: 180px; }
  .lt-open-btn, .lt-btn { font: 600 .82rem Inter, system-ui, sans-serif; color: var(--pri-text, #2f5bd3); background: var(--pri-soft, #e8eeff);
    border: 1.5px solid color-mix(in srgb, var(--pri, #4f7cff) 35%, transparent); border-radius: 10px; padding: 7px 12px; cursor: pointer; min-height: 34px; }
  .lt-open-btn { margin-left: auto; }
  .lt-btn:hover, .lt-open-btn:hover { filter: brightness(.97); }
  body.lt-open { overflow: hidden; }
  #lt-ov { display: none; position: fixed; inset: 0; z-index: 400; background: rgba(15, 20, 30, .45); align-items: flex-start; justify-content: center; padding: 16px 8px; }
  #lt-ov.open { display: flex; }
  .lt-box { background: var(--bg, #f6f7f9); color: var(--text); width: min(720px, 100%); max-height: calc(100vh - 32px); overflow: auto; border-radius: 18px;
    box-shadow: 0 20px 60px rgba(0,0,0,.3); display: flex; flex-direction: column; }
  .lt-head { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--border); background: var(--surface); position: sticky; top: 0; z-index: 2; }
  .lt-title { flex: 1; font-weight: 700; }
  .lt-body { padding: 14px 16px 18px; }
  .lt-intro { color: var(--text2); font-size: .9rem; margin: 0 0 12px; }
  .lt-hint { color: var(--text3); font-size: .78rem; }
  .lt-lvrow { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
  .lt-tests { display: grid; gap: 8px; margin-bottom: 12px; }
  .lt-test-row { display: flex; align-items: center; gap: 12px; text-align: left; background: var(--surface); color: var(--text); border: 1px solid var(--border);
    border-radius: 12px; padding: 12px 14px; cursor: pointer; font: inherit; }
  .lt-test-row:hover { border-color: var(--pri); }
  .lt-tn { font-weight: 700; min-width: 64px; }
  .lt-tb { flex: 1; color: var(--text2); font-size: .85rem; }
  .lt-go { color: var(--pri-text, var(--pri)); font-weight: 600; font-size: .85rem; }
  .lt-prog { display: flex; justify-content: space-between; font-size: .82rem; color: var(--text2); font-weight: 600; }
  .lt-bar { height: 6px; border-radius: 4px; background: var(--surface3, #e9edf3); margin: 6px 0 10px; overflow: hidden; }
  .lt-bar i { display: block; height: 100%; background: var(--pri, #4f7cff); border-radius: 4px; }
  .lt-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  .lt-tags span { font-size: .72rem; font-weight: 600; color: var(--text2); background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 2px 8px; }
  .lt-card.exercise-view { display: block; max-width: none; padding: 0; margin: 0; }
  .lt-nav { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; margin-top: 12px; }
  .lt-result { text-align: center; padding: 8px 0 4px; }
  .lt-big { font-size: 2.6rem; font-weight: 800; letter-spacing: -.02em; }
  .lt-pct { color: var(--text2); font-weight: 600; }
  .lt-sub { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--text3); margin: 16px 0 6px; }
  .lt-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .lt-chip { font-size: .8rem; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 4px 10px; }
  .lt-chip.all { border-color: #16a34a; } .lt-chip.none { border-color: #dc2626; }
  .lt-missed { display: grid; gap: 8px; }
  .lt-miss { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; }
  .lt-mnl b { color: #16a34a; }
  .lt-men { color: var(--text2); font-size: .85rem; font-style: italic; }
  .lt-mmeta { color: var(--text3); font-size: .74rem; margin-top: 2px; }
  .lt-home { display: flex; align-items: center; gap: 12px; justify-content: space-between; background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius, 16px); padding: 14px 16px; margin: 0 0 16px; }
  .lt-home-t { font-weight: 700; }
  .lt-home-s { color: var(--text2); font-size: .85rem; }
  @media (max-width: 720px) { #lt-ov { padding: 0; } .lt-box { max-height: 100vh; height: 100%; border-radius: 0; } .lt-open-btn { margin-left: 0; } }
  `;
  document.head.appendChild(st);
  window.addEventListener('load', () => document.head.appendChild(st));

  window.UxTests = { levels: () => sel.slice(), setLevels: l => setLevels(l || []), makeTest, categories, open, levelOfItem, levelOfVerb };
})();
