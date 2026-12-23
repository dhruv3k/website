// ─── verbs-plus.js (UI-A) ───
// 1. Merges window.VERB_INDEX (1,516 rows) + window.VERB_SENT_TSV into VERB_DATA.verbs.
// 2. Group-by bar (#vp-groupbar): Difficulty | Most used | A–Z | Verb type | Body part | Theme,
//    multi-select chips, search (infinitive / any form / English). Persisted: 'leervlaams_verbgroups'.
// 3. Full view: replaces renderTable() with a renderer that draws only the selected verbs,
//    100 at a time ("Show more"). VERB_DATA.verbs keeps ALL verbs, so every `vi` index stays stable.
// 4. Compact view (APP.viewMode==='compact' or the "🎯 Practise forms" button): FormPractice table
//    in #vp-compact inside #verb-table-view.
// 5. pickVerbExercise() only draws from selected verbs that have sentences.
// 6. Cards view: replaces renderCardGrid() — cards follow the same Group-by selection + search,
//    100 at a time ("Show more"), so verbs without a hand-made `cat` appear too.
(function () {
  'use strict';
  if (typeof VERB_DATA === 'undefined' || typeof V_COLS === 'undefined' || !Array.isArray(VERB_DATA.verbs)) return;

  const LS_KEY = 'leervlaams_verbgroups';
  const CHUNK = 100;
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const LVL_ORD = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4 };
  const MODALS = ['kunnen', 'moeten', 'mogen', 'willen', 'zullen', 'hoeven'];
  const COL_KEYS = new Set(V_COLS.map(c => c.key));
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ───────────────────────── 1. merge ─────────────────────────
  const mergeStats = { tagged: 0, added: 0, sentences: 0, errors: 0 };
  const addedVerbs = [];
  (function vpMerge() {
    const verbs = VERB_DATA.verbs;
    const byNl = new Map();
    verbs.forEach(v => { if (v && v.nl && !byNl.has(v.nl)) byNl.set(v.nl, v); });
    const TAGS = ['lvl', 'lvlEst', 'rank', 'rankEst', 'flags', 'body'];
    (Array.isArray(window.VERB_INDEX) ? window.VERB_INDEX : []).forEach(row => {
      try {
        if (!row || !row.nl) return;
        const v = byNl.get(row.nl);
        if (v) {
          TAGS.forEach(k => { if (row[k] !== undefined && v[k] === undefined) v[k] = row[k]; });
          if (!v.en && row.en) v.en = row.en;
          if (!v.emoji && row.emoji) v.emoji = row.emoji;
          mergeStats.tagged++;
          return;
        }
        const nv = {
          cat: row.cat || null, en: row.en || '', nl: row.nl, emoji: row.emoji || '🔹',
          ik: row.ik, jij: row.jij, hij: row.hij, pastIk: row.pastIk, pastRest: row.pastRest,
          participle: row.participle, aux: row.aux, pp: row.pp || '—', pp2: row.pp2 || '—',
          forms: Object.assign({}, row.forms || {}), sentences: {}, light: true
        };
        TAGS.forEach(k => { if (row[k] !== undefined) nv[k] = row[k]; });
        verbs.push(nv);
        byNl.set(nv.nl, nv);
        addedVerbs.push(nv);
        mergeStats.added++;
      } catch (e) { mergeStats.errors++; console.warn('VERB_INDEX merge failed', row, e); }
    });

    // "inf\tcolKey\tnl\ten" → one shared list in office.simple AND kids.simple.
    const lists = new Map();
    (Array.isArray(window.VERB_SENT_TSV) ? window.VERB_SENT_TSV : []).forEach(line => {
      try {
        const p = String(line).split('\t');
        if (p.length < 3) return;
        const inf = p[0].trim(), col = p[1].trim(), nl = p[2].trim(), en = p.slice(3).join(' ').trim();
        const v = byNl.get(inf);
        if (!v || !COL_KEYS.has(col) || !nl) { console.warn('VERB_SENT_TSV: skipped', line); mergeStats.errors++; return; }
        const key = inf + '\t' + col;
        let list = lists.get(key);
        if (!list) {
          v.sentences = v.sentences || {};
          const sc = v.sentences[col] = v.sentences[col] || {};
          sc.office = sc.office || {}; sc.kids = sc.kids || {};
          const has = a => Array.isArray(a) && a.some(s => s && s.nl && s.nl !== '—');
          if (has(sc.office.simple) && has(sc.kids.simple)) { lists.set(key, null); return; } // hand-made data wins
          list = [];
          if (!has(sc.office.simple)) sc.office.simple = list;
          if (!has(sc.kids.simple)) sc.kids.simple = list;
          lists.set(key, list);
        }
        if (list === null) return;
        list.push({ nl, en, tags: [], visuals: [] });
        mergeStats.sentences++;
      } catch (e) { mergeStats.errors++; console.warn('VERB_SENT_TSV merge failed', line, e); }
    });
  })();

  // vGetSents: fall back to the simple list when natural is empty (light verbs only have simple).
  const origGetSents = window.vGetSents;
  if (typeof origGetSents === 'function') {
    window.vGetSents = function (verb, colKey) {
      const r = origGetSents(verb, colKey);
      if (r || APP.difficulty === 'simple') return r;
      const d = APP.difficulty;
      try { APP.difficulty = 'simple'; return origGetSents(verb, colKey); }
      finally { APP.difficulty = d; }
    };
  }

  // Search index: light verbs get a proper category label and the shared office/kids list once.
  function verbSearchEntries(verbs) {
    const entries = [];
    verbs.forEach(verb => {
      if (!verb || !verb.sentences) return;
      const seen = new Set();
      V_COLS.forEach(col => ['office', 'kids'].forEach(th => ['simple', 'natural'].forEach(d => {
        let s; try { s = verb.sentences[col.key][th][d]; } catch (e) {}
        if (!Array.isArray(s) || seen.has(s)) return;
        seen.add(s);
        s.forEach(x => {
          if (x && x.nl && x.nl !== '—') {
            if (x.en == null) x.en = '';
            entries.push({ tab: 'Verbs', category: (verb.cat || verb.lvl || 'Verbs') + ' › ' + verb.nl, colLabel: col.label, sent: x });
          }
        });
      })));
    });
    return entries;
  }
  window.registerVerbSentences = function () { registerSentences(verbSearchEntries(VERB_DATA.verbs)); };
  try { registerSentences(verbSearchEntries(addedVerbs)); } catch (e) {}

  // ───────────────────────── tags / order ─────────────────────────
  function tagsOf(v) {
    if (v._vpT) return v._vpT;
    const f = Array.isArray(v.flags) ? v.flags : null;
    const has = k => !!f && f.some(x => x === k || String(x).indexOf(k + ':') === 0);
    const t = {};
    t.sep = f ? has('sep') : /\s/.test(v.ik || '');
    t.insep = has('insep');
    t.modal = has('modal') || MODALS.includes(v.nl);
    t.irr = has('irr');
    t.refl = has('refl');
    t.zijn = has('zijn') || has('zijnhebben') || /zijn/.test(String(v.aux || ''));
    t.regular = !t.irr && !t.modal;
    v._vpT = t;
    return t;
  }
  function hasAnySents(v) {
    if (v._vpHasS !== undefined) return v._vpHasS;
    let ok = false;
    const S = v.sentences || {};
    Object.keys(S).some(col => ['office', 'kids'].some(th => ['simple', 'natural'].some(d => {
      const a = S[col] && S[col][th] && S[col][th][d];
      ok = Array.isArray(a) && a.some(s => s && s.nl && s.nl !== '—');
      return ok;
    })));
    return (v._vpHasS = ok);
  }
  function hayOf(v) {
    if (v._vpHay) return v._vpHay;
    const forms = V_COLS.map(c => { try { return vGetForm(v, c.key); } catch (e) { return ''; } })
      .filter(x => x && x !== '—').map(x => String(x).toLowerCase().replace(/!/g, ''));
    return (v._vpHay = { forms, words: new Set(forms.join(' ').split(/\s+/)), en: String(v.en || '').toLowerCase(), nl: String(v.nl || '').toLowerCase() });
  }
  // Popularity position: rank first, then (rank null = beyond) level, then alphabet.
  function computeOrder() {
    const verbs = VERB_DATA.verbs;
    const idx = verbs.map((v, i) => i);
    idx.sort((a, b) => {
      const A = verbs[a], B = verbs[b];
      const ra = A.rank == null ? 1e9 : +A.rank, rb = B.rank == null ? 1e9 : +B.rank;
      if (ra !== rb) return ra - rb;
      const la = LVL_ORD[A.lvl] == null ? 9 : LVL_ORD[A.lvl], lb = LVL_ORD[B.lvl] == null ? 9 : LVL_ORD[B.lvl];
      if (la !== lb) return la - lb;
      return String(A.nl).localeCompare(String(B.nl), 'nl');
    });
    idx.forEach((vi, pos) => { verbs[vi]._vpPos = pos; });
  }
  computeOrder();

  // ───────────────────────── groupings ─────────────────────────
  const themeCats = (typeof verbCats !== 'undefined' ? verbCats : [...new Set(VERB_DATA.verbs.map(v => v.cat))]).filter(Boolean);
  const letters = [...new Set(VERB_DATA.verbs.map(v => String(v.nl || '?').charAt(0).toUpperCase()))].sort();
  const byPos = (a, b) => VERB_DATA.verbs[a]._vpPos - VERB_DATA.verbs[b]._vpPos;
  const byAlpha = (a, b) => String(VERB_DATA.verbs[a].nl).localeCompare(String(VERB_DATA.verbs[b].nl), 'nl');
  const byIndex = (a, b) => a - b;
  const GROUPS = {
    level: { label: 'Difficulty', chips: LEVELS.map(l => ({ k: l, label: l })), def: ['A1'],
      match: (v, k) => v.lvl === k, sort: byPos },
    mostused: { label: 'Most used', single: true, def: ['100'],
      chips: [{ k: '100', label: 'Top 100' }, { k: '200', label: 'Top 200' }, { k: '500', label: 'Top 500' }, { k: 'all', label: 'All' }],
      match: (v, k) => k === 'all' || v._vpPos < +k, sort: byPos },
    az: { label: 'A–Z', chips: letters.map(l => ({ k: l, label: l })), def: ['A'],
      match: (v, k) => String(v.nl || '?').charAt(0).toUpperCase() === k, sort: byAlpha },
    type: { label: 'Verb type', def: ['sep'],
      chips: [{ k: 'sep', label: 'Separable' }, { k: 'insep', label: 'Inseparable' }, { k: 'irr', label: 'Irregular' },
              { k: 'zijn', label: 'Takes zijn' }, { k: 'refl', label: 'Reflexive' }, { k: 'modal', label: 'Modal' }, { k: 'regular', label: 'Regular' }],
      match: (v, k) => !!tagsOf(v)[k], sort: byPos },
    body: { label: 'Body part', def: ['eyes'],
      chips: [['eyes', '👀 eyes'], ['ears', '👂 ears'], ['mouth', '👄 mouth'], ['hands', '✋ hands'], ['feet', '🦶 feet'],
              ['head', '🧠 head'], ['body', '🧍 body'], ['none', '⚪ none']].map(([k, label]) => ({ k, label })),
      match: (v, k) => (v.body || 'none') === k, sort: byPos },
    theme: { label: 'Theme', chips: themeCats.map(c => ({ k: c, label: c })), def: themeCats.slice(),
      match: (v, k) => v.cat === k, sort: byIndex }
  };
  const GROUP_ORDER = ['level', 'mostused', 'az', 'type', 'body', 'theme'];

  // ───────────────────────── state ─────────────────────────
  const state = (function load() {
    const s = (typeof loadJSON === 'function' ? loadJSON(LS_KEY, null) : null) || {};
    const out = { group: GROUPS[s.group] ? s.group : 'mostused', chips: {}, q: typeof s.q === 'string' ? s.q : '' };
    GROUP_ORDER.forEach(g => {
      const valid = new Set(GROUPS[g].chips.map(c => c.k));
      const saved = s.chips && Array.isArray(s.chips[g]) ? s.chips[g].filter(k => valid.has(k)) : null;
      out.chips[g] = saved || GROUPS[g].def.filter(k => valid.has(k));
    });
    return out;
  })();
  function save() { try { saveJSON(LS_KEY, state); } catch (e) {} }

  let shown = CHUNK;          // Full view: rows currently drawn
  let forceCompact = false;   // "🎯 Practise forms" from Full view
  let fp = null;              // FormPractice instance
  let curView = 'table';
  const sentIdx = {};

  // Returns { sections:[{key,label,items:[vi]}], list:[vi], fallback:bool }
  function selection() {
    const verbs = VERB_DATA.verbs, G = GROUPS[state.group], chips = state.chips[state.group];
    const q = state.q.trim().toLowerCase();
    const matchQ = v => {
      if (!q) return true;
      const h = hayOf(v);
      return h.nl.includes(q) || h.en.includes(q) || h.forms.some(f => f.includes(q));
    };
    const qScore = vi => {
      if (!q) return 0;
      const h = hayOf(verbs[vi]);
      return h.nl === q ? 0 : (h.words.has(q) || h.forms.includes(q)) ? 1 : h.nl.indexOf(q) === 0 ? 2 : 3;
    };
    const build = (useChips) => {
      const order = useChips ? G.chips.filter(c => chips.includes(c.k)) : [{ k: '*', label: 'All verbs' }];
      if (useChips && G.single && order.length) order.splice(0, order.length - 1); // nested sets → the largest
      const secs = order.map(c => ({ key: c.k, label: c.label, items: [] }));
      verbs.forEach((v, vi) => {
        if (!v || !matchQ(v)) return;
        const s = useChips ? secs.find(sec => G.match(v, sec.key)) : secs[0];
        if (s) s.items.push(vi);
      });
      secs.forEach(s => s.items.sort((a, b) => (qScore(a) - qScore(b)) || G.sort(a, b)));
      return secs.filter(s => s.items.length);
    };
    let sections = build(true), fallback = false;
    if (q && !sections.length) { sections = build(false); fallback = true; }
    const list = [];
    sections.forEach(s => list.push(...s.items));
    return { sections, list, fallback };
  }

  // ───────────────────────── DOM ─────────────────────────
  const $ = id => document.getElementById(id);
  function isCompact() { return APP.viewMode === 'compact' || forceCompact; }

  function ensureDom() {
    if ($('vp-groupbar')) return true;
    const tab = $('tab-verbs'), tv = $('verb-table-view');
    if (!tab || !tv) return false;
    const bar = document.createElement('div');
    bar.id = 'vp-groupbar';
    bar.className = 'vp-groupbar';
    bar.innerHTML =
      '<div class="vp-row"><span class="vp-lbl">Group by</span><span id="vp-groups" class="vp-groups"></span>' +
      '<span class="vp-grow"></span><input id="vp-search" class="vp-search" type="search" autocomplete="off" ' +
      'placeholder="🔍 Search a verb, any form or English…">' +
      '<span id="vp-count" class="vp-count"></span></div>' +
      '<div class="vp-row vp-chips-row"><span class="vp-lbl">Show</span><span class="cat-picker vp-chips" id="vp-chips"></span>' +
      '<button type="button" id="vp-practise-btn" class="cat-action-btn vp-practise">🎯 Practise forms</button>' +
      '<button type="button" id="vp-full-btn" class="cat-action-btn vp-practise" style="display:none">📖 Full table</button></div>';
    const sticky = $('verb-sticky-controls');
    if (sticky && sticky.parentNode === tab) sticky.after(bar); else tab.insertBefore(bar, tab.firstChild);

    const compact = document.createElement('div');
    compact.id = 'vp-compact';
    compact.style.display = 'none';
    tv.insertBefore(compact, tv.firstChild);
    const more = document.createElement('div');
    more.id = 'vp-full-more';
    more.className = 'vp-more';
    const wrap = tv.querySelector('.table-wrap');
    if (wrap) wrap.after(more); else tv.appendChild(more);

    $('vp-search').value = state.q;
    let t = null;
    $('vp-search').addEventListener('input', e => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = e.target.value; save(); onSelectionChange(); }, 200);
    });
    $('vp-practise-btn').onclick = () => { forceCompact = true; renderTablePart(); };
    $('vp-full-btn').onclick = () => { forceCompact = false; renderTablePart(); };
    return true;
  }

  function renderBar() {
    const gEl = $('vp-groups'), cEl = $('vp-chips');
    if (!gEl || !cEl) return;
    gEl.innerHTML = GROUP_ORDER.map(g => '<button type="button" class="view-btn' + (g === state.group ? ' active' : '') +
      '" data-vpgroup="' + g + '">' + GROUPS[g].label + '</button>').join('');
    gEl.querySelectorAll('[data-vpgroup]').forEach(b => b.onclick = () => {
      state.group = b.dataset.vpgroup; save(); renderBar(); onSelectionChange();
    });
    const G = GROUPS[state.group], sel = state.chips[state.group];
    cEl.innerHTML = G.chips.map(c => '<button type="button" class="cat-btn' + (sel.includes(c.k) ? ' sel' : '') +
      '" data-vpchip="' + esc(c.k) + '">' + esc(c.label) + '</button>').join('') +
      (G.single ? '' : '<button type="button" class="cat-action-btn" data-vpall="1">Select all</button>') +
      '<button type="button" class="cat-action-btn" data-vpclear="1">Clear</button>';
    cEl.querySelectorAll('[data-vpchip]').forEach(b => b.onclick = () => {
      const k = b.dataset.vpchip, arr = state.chips[state.group], i = arr.indexOf(k);
      if (i >= 0) arr.splice(i, 1); else arr.push(k);
      save(); renderBar(); onSelectionChange();
    });
    if (cEl.querySelector('[data-vpall]')) cEl.querySelector('[data-vpall]').onclick = () => { state.chips[state.group] = G.chips.map(c => c.k); save(); renderBar(); onSelectionChange(); };
    cEl.querySelector('[data-vpclear]').onclick = () => { state.chips[state.group] = []; save(); renderBar(); onSelectionChange(); };
  }

  function onSelectionChange() {
    shown = CHUNK; cardsShown = CHUNK;
    if (curView === 'cards') renderCards(); else renderTablePart();
  }

  // ───────────────────────── Cards view ─────────────────────────
  // Follows the same Group-by bar + search as the table (all 1,516 verbs, not only the
  // hand-made categories), CHUNK cards at a time.
  let cardsShown = CHUNK;
  function renderCards() {
    const grid = $('verb-card-grid');
    if (!grid) return;
    const sel = selection();
    grid.innerHTML = '';
    let drawn = 0;
    for (const sec of sel.sections) {
      if (drawn >= cardsShown) break;
      const hdr = document.createElement('div');
      hdr.className = 'cat-hdr';
      let html = '<div class="cat-hdr-title">' + esc(sec.label) + ' · ' + sec.items.length + '</div>';
      if (state.group === 'theme' && typeof getCatStory === 'function' && typeof buildStoryHtml === 'function') {
        try { html += buildStoryHtml(getCatStory(sec.key), 'cat-hdr-story'); } catch (e) {}
      }
      hdr.innerHTML = html;
      grid.appendChild(hdr);
      const group = document.createElement('div');
      group.className = 'cat-group';
      grid.appendChild(group);
      for (const vi of sec.items) {
        if (drawn >= cardsShown) break;
        const verb = VERB_DATA.verbs[vi];
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.id = 'vcard_' + vi;
        card.innerHTML =
          '<span class="card-emoji">' + (verb.emoji || '🔹') + '</span>' +
          '<div class="card-nl">' + esc(verb.nl) + ' ' + (typeof speakBtnHtml === 'function' ? speakBtnHtml(verb.nl) : '') + '</div>' +
          '<div class="card-en">' + esc(verb.en) + '</div>' +
          '<div class="card-sent-wrap"><div id="vcard_' + vi + '_sent"></div>' +
          '<div class="cell-cover" id="vcard_' + vi + '_cover" onclick="revealCell(\'vcard_' + vi + '\')">' +
          '<span class="cover-word">' + esc(verb.nl) + '</span></div></div>';
        group.appendChild(card);
        if (typeof renderVerbCardSentence === 'function') renderVerbCardSentence(vi);
        drawn++;
      }
    }
    let more = $('vp-cards-more');
    if (!more) {
      more = document.createElement('div');
      more.id = 'vp-cards-more';
      more.className = 'vp-more';
      grid.after(more);
    }
    more.innerHTML = drawn < sel.list.length
      ? '<button type="button" class="cat-action-btn" id="vp-cards-more-btn">Show ' + Math.min(CHUNK, sel.list.length - drawn) + ' more</button>'
      : '';
    if (drawn < sel.list.length) $('vp-cards-more-btn').onclick = () => { cardsShown += CHUNK; renderCards(); };
    setCount(sel, drawn);
  }
  window.renderCardGrid = function () { try { renderCards(); } catch (e) { console.error('verbs-plus cards', e); } };

  function setCount(sel, drawn) {
    const el = $('vp-count');
    if (!el) return;
    const n = sel.list.length;
    let txt = n + ' verb' + (n === 1 ? '' : 's');
    if (drawn != null && drawn < n) txt = drawn + ' of ' + txt;
    if (sel.fallback) txt += ' · no match in this group, showing all matches for “' + esc(state.q.trim()) + '”';
    else if (!n && !state.chips[state.group].length) txt = 'Pick a group above';
    el.innerHTML = txt;
  }

  // ───────────────────────── Full table ─────────────────────────
  function auxBadge(verb) {
    if (!verb.aux || verb.aux === '—') return '';
    const ac = String(verb.aux).indexOf('hebben') === 0 ? 'aux-h' : 'aux-z';
    return ' <span class="aux ' + ac + '">' + esc(verb.aux) + '</span>';
  }
  function lvlChip(verb) {
    return verb.lvl ? ' <span class="vp-lvl vp-lvl-' + esc(verb.lvl) + '" title="' + (verb.lvlEst ? 'estimated level' : 'level') + '">' + esc(verb.lvl) + '</span>' : '';
  }

  function buildFullRow(verb, vi, cellsToFill) {
    const withSents = hasAnySents(verb);
    let html = '<td class="verb-cell"><span class="verb-emoji">' + verb.emoji + '</span>'
      + '<div class="verb-en">' + esc(verb.en) + '</div>'
      + '<div class="verb-nl">' + esc(verb.nl) + lvlChip(verb) + '</div></td>';
    V_COLS.forEach(col => {
      const form = vGetForm(verb, col.key);
      const cid = 'vtbl_' + vi + '_' + col.key;
      if (form === '—') { html += '<td class="conj-cell na ' + col.cls + '"><span class="conj-form">—</span></td>'; return; }
      const display = esc(form) + (col.key === 'participle' ? auxBadge(verb) : '');
      if (!withSents) {
        html += '<td class="conj-cell ' + col.cls + '"><span class="conj-form">' + display + '</span>' + speakBtnHtml(form) + '</td>';
        return;
      }
      html += '<td class="conj-cell ' + col.cls + '">'
        + '<span class="conj-form">' + display + '</span>' + speakBtnHtml(form)
        + '<div class="cell-expanded" id="' + cid + '"></div>'
        + '<div class="cell-cover" id="' + cid + '_cover" onclick="revealCell(\'' + cid + '\')">'
        + '<span class="conj-form">' + display + '</span>' + speakBtnHtml(form)
        + '</div></td>';
      cellsToFill.push([cid, vi, col.key]);
    });
    if (!withSents) html = html.replace('<td class="verb-cell">', '<td class="verb-cell vp-light" title="Forms only · no example sentences yet">');
    return html;
  }

  function renderFull() {
    const table = $('verb-table');
    if (!table) return;
    table.querySelectorAll('tbody').forEach(el => el.remove());
    const sel = selection();
    const verbs = VERB_DATA.verbs, cellsToFill = [], ncol = V_COLS.length + 1;
    const isTheme = state.group === 'theme';
    let budget = shown, drawn = 0;
    sel.sections.forEach((sec, si) => {
      if (budget <= 0) return;
      const bodyId = 'vcatbody_vp' + si, toggleId = 'vcattoggle_vp' + si;
      const tbody = document.createElement('tbody');
      tbody.id = bodyId;
      const collapsible = isTheme && !state.q.trim();
      tbody.className = 'cat-group' + (collapsible && !verbExpandedCats.has(sec.key) ? ' collapsed' : '');
      const story = isTheme && typeof getCatStory === 'function' ? getCatStory(sec.key) : null;
      const headTr = document.createElement('tr');
      headTr.className = 'cat-row';
      headTr.innerHTML = '<td colspan="' + ncol + '"><div class="cat-row-frozen"><div class="cat-row-title">' + esc(sec.label) +
        ' <span class="vp-sec-n">· ' + sec.items.length + '</span></div>' +
        (story ? buildStoryHtml(story, 'cat-row-story') : '') + '</div></td>';
      tbody.appendChild(headTr);
      if (collapsible) {
        const exp = verbExpandedCats.has(sec.key);
        const tt = document.createElement('tr');
        tt.className = 'cat-toggle-row';
        tt.id = toggleId;
        tt.onclick = () => toggleCatGroup(sec.key, bodyId, toggleId);
        tt.innerHTML = '<td colspan="' + ncol + '"><span class="cat-toggle-btn"><span class="cat-toggle-chevron">' + (exp ? '▾' : '▸') +
          '</span> ' + esc(sec.label) + ' — tap to <span class="cat-toggle-action">' + (exp ? 'hide' : 'show') + '</span></span></td>';
        tbody.appendChild(tt);
      }
      sec.items.slice(0, budget).forEach(vi => {
        const verb = verbs[vi];
        const tr = document.createElement('tr');
        tr.dataset.vi = vi;
        tr.innerHTML = buildFullRow(verb, vi, cellsToFill);
        tbody.appendChild(tr);
        drawn++;
        if (verb.related && ((verb.related.separable || []).length || (verb.related.nonSeparable || []).length)) {
          const relTr = document.createElement('tr');
          relTr.className = 'related-row';
          const relId = 'vrel_' + vi;
          relTr.innerHTML = '<td colspan="' + ncol + '"><button class="related-toggle" onclick="toggleRelated(\'' + relId +
            '\')">🔗 Related verbs (separable / non-separable)</button><div class="related-body" id="' + relId + '"></div></td>';
          tbody.appendChild(relTr);
        }
      });
      budget -= Math.min(budget, sec.items.length);
      table.appendChild(tbody);
    });
    if (!sel.list.length) {
      const tb = document.createElement('tbody');
      tb.innerHTML = '<tr><td colspan="' + ncol + '"><div class="no-example">' +
        (state.chips[state.group].length ? 'No verbs match.' : 'Pick a group above to see verbs.') + '</div></td></tr>';
      table.appendChild(tb);
    }
    cellsToFill.forEach(([cid, vi, key]) => { try { renderTblCellSentence(cid, vi, key); } catch (e) {} });
    const more = $('vp-full-more');
    if (more) {
      if (drawn < sel.list.length) {
        more.innerHTML = '<span class="vp-count">Showing ' + drawn + ' of ' + sel.list.length + ' verbs</span> ' +
          '<button type="button" class="cat-action-btn" id="vp-more-btn">Show ' + Math.min(CHUNK, sel.list.length - drawn) + ' more</button>';
        $('vp-more-btn').onclick = () => { shown += CHUNK; renderFull(); };
      } else more.innerHTML = '';
    }
    setCount(sel, drawn);
  }

  // ───────────────────────── Compact table ─────────────────────────
  function sentList(verb, colKey) {
    const S = verb.sentences && verb.sentences[colKey];
    if (!S) return [];
    const other = APP.theme === 'office' ? 'kids' : 'office';
    const order = [[APP.theme, 'simple'], [APP.theme, 'natural'], [other, 'simple'], [other, 'natural']];
    for (let i = 0; i < order.length; i++) {
      const a = S[order[i][0]] && S[order[i][0]][order[i][1]];
      const ok = Array.isArray(a) ? a.filter(s => s && s.nl && s.nl !== '—') : [];
      if (ok.length) return ok;
    }
    return [];
  }

  function sentHtml(vi, colKey) {
    const verb = VERB_DATA.verbs[vi];
    if (!verb) return null;
    const id = 'vp-sent-' + vi + '-' + colKey;
    let forms = [];
    try { forms = vExerciseTargets(vGetForm(verb, colKey), colKey).map(t => t.replace(/!+$/, '')); } catch (e) {}
    const has = s => forms.some(f => typeof locateWholeWord === 'function' && locateWholeWord(substituteNames(s.nl), f));
    const all = sentList(verb, colKey);
    const list = all.filter(has).concat(all.filter(s => !has(s)));   // sentences with this exact form first
    if (!list.length) return '<div class="vp-sent" id="' + id + '"><div class="no-example">Nog geen voorbeeld · No example yet</div></div>';
    const k = vi + '|' + colKey;
    const i = (sentIdx[k] || 0) % list.length;
    const s = list[i];
    const nl = substituteNames(s.nl);
    return '<div class="vp-sent" id="' + id + '">'
      + '<div class="vp-sent-nl">' + (window.MiniPlus && MiniPlus.markForm ? MiniPlus.markForm(nl, forms) : highlightSentence(nl)) + ' ' + speakBtnHtml(nl) + '</div>'
      + (s.en ? '<div class="vp-sent-en">' + esc(substituteNames(s.en)) + '</div>' : '')
      + (list.length > 1 ? '<button type="button" class="cat-action-btn vp-next" onclick="event.stopPropagation();VerbsPlus.cycleSent(' +
        vi + ',\'' + colKey + '\')">🔄 ' + (i + 1) + ' / ' + list.length + '</button>' : '')
      + '</div>';
  }

  function cycleSent(vi, colKey) {
    const k = vi + '|' + colKey;
    sentIdx[k] = (sentIdx[k] || 0) + 1;
    const el = $('vp-sent-' + vi + '-' + colKey);
    if (el) el.outerHTML = sentHtml(vi, colKey);
  }

  function compactRows() {
    const verbs = VERB_DATA.verbs;
    const sel = selection();
    setCount(sel, null);
    const multi = sel.sections.length > 1;
    const rows = [];
    sel.sections.forEach(sec => sec.items.forEach(vi => {
      const v = verbs[vi], cells = {};
      V_COLS.forEach(c => { let f; try { f = vGetForm(v, c.key); } catch (e) { f = '—'; } cells[c.key] = f || '—'; });
      const row = {
        id: String(vi),
        head: '<span class="vp-emoji">' + v.emoji + '</span> <b class="vp-nl">' + esc(v.nl) + '</b> <span class="vp-badges">' + auxBadge(v) + lvlChip(v) + '</span>',
        sub: v.en || '',
        cells
      };
      if (multi) row.group = esc(sec.label) + ' · ' + sec.items.length;
      rows.push(row);
    }));
    return rows;
  }

  function renderCompact() {
    const host = $('vp-compact');
    if (!host) return;
    if (!window.FormPractice || typeof FormPractice.create !== 'function') {
      // Minimal fallback (FormPractice missing): plain read-only table.
      const rows = compactRows().slice(0, 150);
      host.innerHTML = '<div class="table-wrap"><table class="vp-fallback"><thead><tr><th>Verb</th>' +
        V_COLS.map(c => '<th>' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr><td>' + r.head + '<div class="verb-en">' + esc(r.sub) + '</div></td>' +
          V_COLS.map(c => '<td>' + esc(r.cells[c.key]) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
      return;
    }
    if (!fp) {
      fp = FormPractice.create({
        id: 'verbs',
        container: host,
        rowHeader: 'Verb',
        columns: V_COLS.map(c => ({ key: c.key, label: c.label, note: '' })),
        presets: [
          { label: 'Present (ik · jij · hij)', keys: ['ik_pres', 'jij_pres', 'hij_pres'] },
          { label: 'Past (ik · rest · participle)', keys: ['ik_past', 'rest_past', 'participle'] },
          { label: 'Perfect (participle · perfectum · plusquamperf.)', keys: ['participle', 'perfect', 'pluperfect'] },
          { label: 'Future & conditional (zal · zou)', keys: ['future', 'conditional'] },
          { label: 'Passive', keys: ['passive_pres', 'passive_past'] }
        ],
        getRows: compactRows,
        onCellTap: (rowId, colKey) => sentHtml(+rowId, colKey),
        emptyText: state.chips[state.group].length ? 'No verbs match' : 'Pick a group above'
      });
    }
    fp.render();
  }

  // ───────────────────────── switching ─────────────────────────
  function renderTablePart() {
    if (!ensureDom()) return;
    const compact = isCompact();
    const tv = $('verb-table-view');
    tv.querySelectorAll(':scope > .swipe-hint, :scope > .table-wrap, :scope > .legend, :scope > #vp-full-more')
      .forEach(el => { el.style.display = compact ? 'none' : ''; });
    $('vp-compact').style.display = compact ? '' : 'none';
    $('vp-practise-btn').style.display = compact || curView !== 'table' ? 'none' : '';
    $('vp-full-btn').style.display = forceCompact && APP.viewMode !== 'compact' && curView === 'table' ? '' : 'none';
    if (compact) {
      const table = $('verb-table');
      if (table) table.querySelectorAll('tbody').forEach(el => el.remove()); // keep the hidden table empty
      renderCompact();
    } else {
      renderFull();
    }
  }

  // The original renderVerbs() calls renderCardGrid() + renderTable() + registerVerbSentences().
  window.renderTable = function () { try { renderTablePart(); } catch (e) { console.error('verbs-plus render', e); } };

  const origSetVerbView = window.setVerbView;
  window.setVerbView = function (v) {
    curView = v;
    const r = origSetVerbView.apply(this, arguments);
    const bar = $('vp-groupbar');
    if (bar) bar.style.display = '';
    if (v === 'table') renderTablePart();
    if (v === 'cards') { renderCards(); }
    if (v !== 'table' && $('vp-practise-btn')) { $('vp-practise-btn').style.display = 'none'; $('vp-full-btn').style.display = 'none'; }
    return r;
  };

  // Exercises: only selected verbs with sentences (all verbs with sentences if none selected).
  const origPick = window.pickVerbExercise;
  if (typeof origPick === 'function') {
    const runWith = (allowed, self, args) => {
      const all = VERB_DATA.verbs, sparse = new Array(all.length);
      allowed.forEach(i => { sparse[i] = all[i]; });
      VERB_DATA.verbs = sparse;   // holes are skipped by forEach, indices stay valid
      try { return origPick.apply(self, args); } finally { VERB_DATA.verbs = all; }
    };
    window.pickVerbExercise = function () {
      const all = VERB_DATA.verbs;
      const withS = [];
      all.forEach((v, i) => { if (v && hasAnySents(v)) withS.push(i); });
      let sel = [];
      try { sel = selection().list.filter(i => all[i] && hasAnySents(all[i])); } catch (e) {}
      let r = null;
      if (sel.length) r = runWith(sel, this, arguments);
      if (!r) r = runWith(withS, this, arguments);
      return r;
    };
  }

  document.addEventListener('app:viewmodechange', () => {
    if (APP.viewMode !== 'compact') forceCompact = false;
    renderTablePart();
  });
  // Theme / difficulty: refreshAllTabs() → renderVerbs() → renderTable() (= ours) already re-renders.

  window.VerbsPlus = {
    cycleSent, selection, render: renderTablePart, state, stats: mergeStats,
    setGroup(g, chips, q) {
      if (GROUPS[g]) state.group = g;
      if (Array.isArray(chips)) state.chips[state.group] = chips.slice();
      if (typeof q === 'string') { state.q = q; const s = $('vp-search'); if (s) s.value = q; }
      save(); renderBar(); onSelectionChange();
    },
    practise(on) { forceCompact = !!on; renderTablePart(); },
    // Word links: show verb vi in the table (search = its infinitive; widens the group to
    // "Most used · All" when the chips hide it) and return its row element (or null).
    focus(vi) {
      const v = VERB_DATA.verbs[vi];
      if (!v) return null;
      state.q = String(v.nl || '');
      const s = $('vp-search'); if (s) s.value = state.q;
      if (selection().list.indexOf(vi) < 0) { state.group = 'mostused'; state.chips.mostused = ['all']; }
      save(); renderBar(); shown = CHUNK; cardsShown = CHUNK;
      const pos = selection().list.indexOf(vi);
      if (pos >= shown) shown = pos + 1;
      if (curView === 'cards') renderCards(); else renderTablePart();
      if (isCompact()) {
        if (!fp) return null;
        const i = fp.view.findIndex(r => r.id === String(vi));
        return i < 0 ? null : (fp.el && fp.el.querySelector('tr.fp-row[data-r="' + i + '"]'));
      }
      return document.querySelector('#verb-table tr[data-vi="' + vi + '"]');
    },
    get fp() { return fp; }
  };

  // ───────────────────────── styles + init ─────────────────────────
  const st = document.createElement('style');
  st.textContent = `
    .vp-groupbar { margin: 0 0 10px; }
    .vp-groupbar .vp-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; }
    .vp-groupbar .vp-groups { display: flex; flex-wrap: wrap; gap: 4px; }
    .vp-groupbar .vp-groups .view-btn { padding: 4px 10px; }
    .vp-lbl { font-size: .7rem; font-weight: 600; color: var(--text2); }
    .vp-search { flex: 1 1 220px; max-width: 360px; padding: 6px 10px; border-radius: 10px; border: 1.5px solid var(--border2);
      background: var(--surface); color: var(--text); font-size: .75rem; font-family: inherit; }
    .vp-count { font-size: .68rem; color: var(--text2); }
    .vp-practise { font-weight: 600; }
    .vp-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .vp-badges { white-space: nowrap; }
    /* level chips line up: pinned to the right edge of the verb column (full + compact table) */
    #verb-table td.verb-cell { position: relative; padding-right: 46px; }
    #verb-table td.verb-cell .vp-lvl { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); margin: 0; }
    #verb-table td.verb-cell .tg-star { position: absolute; right: 4px; top: 3px; font-size: .8rem; }
    #vp-compact td.fp-head { padding-right: 44px; }
    #vp-compact td.fp-head .vp-lvl { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); margin: 0; }
    .vp-more { display: flex; gap: 8px; align-items: center; padding: 8px 2px; }
    .vp-lvl { display: inline-block; font-size: .55rem; font-weight: 700; padding: 1px 5px; border-radius: 6px; margin-left: 3px;
      vertical-align: middle; background: #e8eef6; color: #3a5070; }
    .vp-lvl-A1 { background: #e3f6e3; color: #1d6b1d; } .vp-lvl-A2 { background: #eef8d8; color: #4f6b10; }
    .vp-lvl-B1 { background: #fff4d6; color: #8a6200; } .vp-lvl-B2 { background: #ffe8d9; color: #9a4410; }
    .vp-lvl-C1 { background: #fbe0e6; color: #962040; }
    .vp-sec-n { font-weight: 400; opacity: .7; }
    .verb-cell.vp-light .verb-nl { opacity: .85; }
    .vp-sent { padding: 4px 2px; text-align: left; }
    .vp-sent-nl { font-size: .8rem; }
    .vp-sent-en { font-size: .7rem; font-style: italic; color: var(--text2); margin-top: 2px; }
    .vp-sent .vp-next { margin-top: 4px; }
    .vp-emoji { font-size: 1.05rem; }
  `;
  document.head.appendChild(st);

  if (ensureDom()) { renderBar(); renderTablePart(); }
})();
