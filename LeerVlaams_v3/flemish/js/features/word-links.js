// word-links.js: tap a word in any sentence → popup with its tiles → Go jumps there; Back returns.
// 1. Index: every verb form (VERB_DATA via vGetForm) and every MINI_TABS item (nl + forms) →
//    normalized word / phrase (≤ 6 words) → targets.
// 2. Wraps highlightSentence (cards, dialogues, search, compact sentences) and buildBlankExercise
//    (sentence only, links without colours; the ▁▁▁ blank is never a link): linkable runs become
//    <span class="wl" data-w="key" tabindex="0">.
// 3. Popup (capture-phase click, so dialogue lines / covers / compact rows don't also react).
// 4. Go: history.replaceState({wl:spot}) + pushState({wl:target}); popstate restores the exact spot
//    (tab, sub-view without drawing a new exercise, verbs group/search, scroll). ⬅ Back pill = history.back().
(function () {
  'use strict';
  if (typeof window.highlightSentence !== 'function') return;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MAX_N = 6;
  // letters, digits, inner apostrophes / hyphens; everything else at the edges is trimmed
  const norm = w => String(w || '').toLowerCase().replace(/!/g, '')
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').replace(/[’‘]/g, "'");
  const AUX = new Set(('heb hebt heeft hebben had hadden is ben bent zijn was waren wordt word worden werd werden ' +
    'zal zult zullen zou zouden zich me mij je jezelf ons er').split(' '));

  // ───────────────────────── 1. index ─────────────────────────
  let IDX = null, ITEM_TAB = null, TAB_ORDER = null;
  function add(map, key, t) {
    key = key.split(/\s+/).map(norm).filter(Boolean).join(' ');
    if (!key || key.split(' ').length > MAX_N) return;
    let arr = map.get(key);
    if (!arr) map.set(key, arr = []);
    const same = arr.find(x => x.kind === t.kind && x.vi === t.vi && x.item === t.item);
    if (same) { if (t.pri < same.pri) same.pri = t.pri; return; }
    arr.push(t);
  }
  function tabOrder() {
    const out = {};
    let n = 0;
    try {
      const c = window.UiShell && UiShell.catalogue ? UiShell.catalogue() : null;
      if (c) [...c.grammar, ...c.topics].forEach(x => { out[x.tab] = n++; });
    } catch (e) {}
    Object.keys(window.MINI_TABS || {}).forEach(t => { if (out[t] == null) out[t] = n++; });
    return out;
  }
  function build() {
    const t0 = performance.now();
    const map = new Map();
    ITEM_TAB = new Map();
    TAB_ORDER = tabOrder();
    const verbs = (typeof VERB_DATA !== 'undefined' && VERB_DATA.verbs) || [];
    verbs.forEach((v, vi) => {
      if (!v || !v.nl) return;
      const t = (pri) => ({ kind: 'verb', vi, pri });
      add(map, v.nl, t(0));
      (typeof V_COLS !== 'undefined' ? V_COLS : []).forEach(c => {
        let f; try { f = vGetForm(v, c.key); } catch (e) { return; }
        if (!f || f === '—') return;
        const words = String(f).split(/[\s\/,]+/).map(norm).filter(Boolean);
        if (words.length === 1) { add(map, words[0], t(1)); return; }
        // "ging aan" / "bel op" (split separable): belongs to gaan / bellen, not to this verb
        const nl = norm(v.nl);
        if (words.some((w, i) => i > 0 && w !== nl && nl.startsWith(w))) return;
        // "heeft gewerkt", "was/waren gebotst", "wordt gewerkt": only the real verb word(s)
        words.forEach(w => { if (!AUX.has(w) && w.length > 3) add(map, w, t(1)); });
      });
    });
    Object.keys(window.MINI_TABS || {}).forEach(tab => {
      const cfg = MINI_TABS[tab];
      (cfg.sections || []).forEach(sec => (sec.items || []).forEach(item => {
        if (!item || !item.nl) return;
        ITEM_TAB.set(item, tab);
        const t = (pri) => ({ kind: 'mini', tab, item, pri });
        const base = typeof miniExerciseWord === 'function' ? miniExerciseWord(item.nl) : item.nl;
        String(base).split(/\s*\/\s*/).forEach(alt => {
          if (alt.indexOf('…') >= 0 || alt.indexOf('...') >= 0) return;
          add(map, alt.replace(/^(de|het)\s+/i, ''), t(0));
        });
        const f = item.forms || {};
        const second = p => { const w = String(p || '').split(/\s+/); return w.length > 1 ? w[1] : ''; };
        [f.word, f.pl, f.dim, f.part, f.ord].forEach(x => { if (x) add(map, String(x).replace(/^(de|het)\s+/i, ''), t(1)); });
        if (f.pos === 'adj') {
          [second(f.de), second(f.een), f.comp, f.sup].forEach(x => { if (x) add(map, x, t(1)); });
          if (f.comp) add(map, f.comp + 'e', t(1));
          if (f.sup) add(map, f.sup + 'e', t(1));
        } else if (f.pos === 'det') {
          // "mijn eigen fiets": only the word that is a form of this determiner (elke / elk, hele / heel)
          const b0 = norm(String(base).split(/\s*\/\s*/)[0].split(/\s+/)[0]);
          [f.de, f.het].forEach(x => String(x || '').split(/\s+/).map(norm).forEach(w => {
            if (w && w !== 'de' && w !== 'het' && w.slice(0, 2) === b0.slice(0, 2)) add(map, w, t(1));
          }));
        }
      }));
    });
    // order: exact word first, then Verbs, then grammar tabs, then topics
    const rank = t => t.kind === 'verb' ? ((verbs[t.vi]._vpPos != null ? verbs[t.vi]._vpPos : t.vi) / 1e5 - 1) : TAB_ORDER[t.tab];
    map.forEach(arr => arr.sort((a, b) => (a.pri - b.pri) || (rank(a) - rank(b))));
    IDX = map;
    WL.stats = { keys: map.size, ms: Math.round(performance.now() - t0) };
    return map;
  }
  function index() { return IDX || build(); }

  // ───────────────────────── 2. linkify ─────────────────────────
  // Same tokens as highlightSentence; greedy longest phrase over words separated only by spaces.
  function linkify(text, colour) {
    if (!text || text === '—' || /[<>]/.test(text)) return colour ? origHL(text) : text;
    const map = index();
    const tokens = text.split(/(\s+|[.,!?;:])/);
    const isWord = s => !!s && !/^\s+$/.test(s) && !/^[.,!?;:]$/.test(s) && !!norm(s);
    const out = [];
    let i = 0;
    while (i < tokens.length) {
      const tk = tokens[i];
      if (!isWord(tk)) { out.push(colour ? origHL(tk) : esc(tk)); i++; continue; }
      // collect up to MAX_N following words joined by whitespace only
      const words = [i];
      let j = i;
      while (words.length < MAX_N) {
        let k = j + 1;
        while (k < tokens.length && tokens[k] === '') k++;
        if (k >= tokens.length || !/^\s+$/.test(tokens[k])) break;
        let m = k + 1;
        while (m < tokens.length && tokens[m] === '') m++;
        if (m >= tokens.length || !isWord(tokens[m])) break;
        words.push(m); j = m;
      }
      let hit = 0, key = '';
      for (let n = words.length; n >= 1; n--) {
        const k = words.slice(0, n).map(w => norm(tokens[w])).join(' ');
        if (map.has(k)) { hit = n; key = k; break; }
      }
      if (!hit) { out.push(colour ? origHL(tk) : esc(tk)); i++; continue; }
      const end = words[hit - 1];
      let inner = '';
      for (let x = i; x <= end; x++) inner += colour ? origHL(tokens[x]) : esc(tokens[x]);
      out.push('<span class="wl" data-w="' + esc(key) + '" tabindex="0">' + inner + '</span>');
      i = end + 1;
    }
    return out.join('');
  }

  const origHL = window.highlightSentence;
  window.highlightSentence = function (text) {
    try { return linkify(text, true); } catch (e) { console.error('word-links', e); return origHL(text); }
  };

  const origBlank = window.buildBlankExercise;
  if (typeof origBlank === 'function') {
    window.buildBlankExercise = function () {
      const html = origBlank.apply(this, arguments);
      try {
        return html.replace(/(<div class="sent-nl">)([^<]*)(<\/div>)/, (m, a, txt, b) => {
          const tmp = document.createElement('textarea');
          tmp.innerHTML = txt;               // decode entities back to text
          return a + linkify(tmp.value, false) + b;
        });
      } catch (e) { return html; }
    };
  }

  // Mini tabs were drawn before this module loaded: re-render each one (once) when it is first
  // shown, so its sentences get links. Any later render (theme, view mode) goes through the wrapper.
  const fresh = new Set();
  const origRender = window.renderMiniTab;
  if (typeof origRender === 'function') {
    window.renderMiniTab = function (tab) { fresh.add(tab); return origRender.apply(this, arguments); };
  }
  function freshen(tab) {
    if (!tab || fresh.has(tab) || !window.MINI_TABS || !MINI_TABS[tab]) return;
    try { window.renderMiniTab(tab); } catch (e) { console.error('word-links render', e); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.tab-btn[data-tab]');
    if (b) freshen(b.dataset.tab);
  });
  function freshenActive() { const b = document.querySelector('.tab-btn.active'); if (b) freshen(b.dataset.tab); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(freshenActive, 0));
  else setTimeout(freshenActive, 0);

  // ───────────────────────── helpers: tabs, labels ─────────────────────────
  function curTab() {
    const s = document.getElementById('tab-start');
    if (s && s.classList.contains('active')) return 'start';
    const b = document.querySelector('.tab-btn.active');
    return b ? b.dataset.tab : 'verbs';
  }
  function tabName(tab) {
    if (tab === 'start') return 'Home';
    if (tab === 'verbs') return 'Verbs';
    try {
      const c = UiShell.catalogue();
      const x = [...c.grammar, ...c.topics, ...c.listen].find(y => y.tab === tab);
      if (x) return x.name;
    } catch (e) {}
    return (MINI_TABS[tab] && MINI_TABS[tab].title) || tab;
  }
  function locate(tab, item) {     // current (sIdx, idx) of an item (sections may have been regrouped)
    const secs = (MINI_TABS[tab] && MINI_TABS[tab].sections) || [];
    for (let s = 0; s < secs.length; s++) {
      const i = (secs[s].items || []).indexOf(item);
      if (i >= 0) return { s, i, heading: secs[s].heading || '' };
    }
    return null;
  }
  function findItem(tab, nl, en) {
    const secs = (MINI_TABS[tab] && MINI_TABS[tab].sections) || [];
    let loose = null;
    for (const sec of secs) for (const it of sec.items || []) {
      if (it.nl === nl && it.en === en) return it;
      if (!loose && it.nl === nl) loose = it;
    }
    if (loose) return loose;
    for (const [it, t] of ITEM_TAB || []) if (t === tab && it.nl === nl) return it;   // hidden by a filter
    return null;
  }
  function stripTags(h) { const d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.trim(); }
  function plain(s) { return stripTags(s).replace(/\s+/g, ' '); }

  // the tile the tapped word sits in, to mark "you're here"
  function hereOf(el) {
    const card = el.closest('.vocab-card');
    if (card) {
      const sd = card.querySelector('[id$="_sent"]');
      const m = sd && sd.id.match(/^mini_(.+)_(\d+)_(\d+)_sent$/);
      if (m && MINI_TABS[m[1]]) { const sec = MINI_TABS[m[1]].sections[+m[2]]; return { item: sec && sec.items[+m[3]] }; }
    }
    const tr = el.closest('tr[data-vi]');
    if (tr) return { vi: +tr.dataset.vi };
    const vs = el.closest('.vp-sent[id^="vp-sent-"]');
    if (vs) { const m = vs.id.match(/^vp-sent-(\d+)-/); if (m) return { vi: +m[1] }; }
    const ms = el.closest('.mp-sent');
    if (ms) {
      const root = el.closest('.fp-root');
      const tab = root && (root.dataset.fp || '').replace(/^mini_/, '');
      const m = (ms.id || '').match(/s(\d+)_(\d+)/);
      if (tab && m && MINI_TABS[tab]) { const sec = MINI_TABS[tab].sections[+m[1]]; return { item: sec && sec.items[+m[2]] }; }
    }
    return null;
  }

  // ───────────────────────── 3. popup ─────────────────────────
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function openPop(el) {
    closePop();
    const key = el.dataset.w, targets = (index().get(key) || []).slice(0, 8);
    if (!targets.length) return;
    const here = hereOf(el);
    pop = document.createElement('div');
    pop.className = 'wl-pop';
    pop.setAttribute('role', 'dialog');
    let rows = '', others = 0;
    targets.forEach((t, n) => {
      let emoji, nl, en, where;
      if (t.kind === 'verb') {
        const v = VERB_DATA.verbs[t.vi];
        emoji = v.emoji || '🔵'; nl = v.nl; en = v.en; where = 'Verbs';
      } else {
        const loc = locate(t.tab, t.item);
        emoji = t.item.emoji || '📘'; nl = t.item.nl; en = t.item.en;
        where = tabName(t.tab) + (loc && loc.heading ? ' › ' + plain(loc.heading) : '');
      }
      const isHere = here && ((t.kind === 'verb' && here.vi === t.vi) || (t.kind === 'mini' && here.item === t.item));
      if (!isHere) others++;
      rows += '<div class="wl-row">' +
        '<span class="wl-em">' + emoji + '</span>' +
        '<span class="wl-txt"><b>' + esc(nl) + '</b> <span class="wl-en">' + esc(plain(en)) + '</span>' +
        '<span class="wl-where">' + esc(where) + '</span></span>' +
        (window.Tags ? Tags.starHtml(t) : '') +
        (isHere ? '<span class="wl-here">You’re here</span>'
          : '<button type="button" class="wl-go" data-n="' + n + '">Go ›</button>') + '</div>';
    });
    pop.innerHTML = '<div class="wl-head"><span class="wl-word">' + esc(el.textContent.trim()) + '</span>' +
      '<button type="button" class="wl-x" aria-label="Close">✕</button></div>' + rows +
      (others ? '' : '<div class="wl-note">You’re on this word’s tile.</div>');
    document.body.appendChild(pop);
    pop.querySelector('.wl-x').onclick = closePop;
    pop.querySelectorAll('.wl-go').forEach(b => b.onclick = () => { const t = targets[+b.dataset.n]; closePop(); jump(t); });
    // place under (or above) the word, inside the viewport
    const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    let left = Math.min(Math.max(8, r.left + r.width / 2 - pw / 2), vw - pw - 8);
    let top = r.bottom + 6;
    if (top + ph > vh - 8 && r.top - ph - 6 > 8) top = r.top - ph - 6;
    pop.style.left = left + window.scrollX + 'px';
    pop.style.top = Math.max(8, top) + window.scrollY + 'px';
    const g = pop.querySelector('.wl-go'); if (g) g.focus({ preventScroll: true });
  }

  document.addEventListener('click', e => {
    const w = e.target.closest && e.target.closest('.wl');
    if (w) {
      if (e.target.closest('.speak-btn, button')) return;   // 🔊 inside a phrase still speaks
      e.stopPropagation(); e.preventDefault();
      openPop(w);
      return;
    }
    if (pop && !pop.contains(e.target)) closePop();
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePop();
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('wl')) {
      e.preventDefault(); e.stopPropagation(); openPop(e.target);
    }
  }, true);
  // phones fire resize when the address bar hides: close only when the width really changes
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => { if (window.innerWidth !== lastW) { lastW = window.innerWidth; closePop(); } });

  // ───────────────────────── 4. jump + exact back ─────────────────────────
  // run fn while next*Exercise does nothing (restoring a view must not draw a new question)
  function quiet(fn) {
    const a = window.nextVerbExercise, b = window.nextMiniExercise;
    window.nextVerbExercise = function () {}; window.nextMiniExercise = function () {};
    try { fn(); } finally { window.nextVerbExercise = a; window.nextMiniExercise = b; }
  }
  function verbSub() {
    const vis = id => { const e = document.getElementById(id); return e && e.style.display !== 'none'; };
    return vis('verb-exercise-view') ? 'exercises' : vis('verb-card-view') ? 'cards' : 'table';
  }
  function miniSub(tab) {
    const e = document.getElementById('mini-exercise-' + tab);
    return e && e.style.display !== 'none' ? 'exercises' : 'vocab';
  }
  function spot() {
    const tab = curTab();
    const S = { k: 'spot', tab, y: Math.round(window.scrollY) };
    if (tab === 'verbs') S.sub = verbSub();
    else if (window.MINI_TABS && MINI_TABS[tab]) S.sub = miniSub(tab);
    if (window.VerbsPlus && VerbsPlus.state) {
      const st = VerbsPlus.state;
      S.vg = { group: st.group, chips: (st.chips[st.group] || []).slice(), q: st.q };
    }
    return S;
  }
  function tabOf(t) { return t.kind === 'verb' ? 'verbs' : t.tab; }
  function ref(t, from) {
    return t.kind === 'verb' ? { k: 'target', kind: 'verb', vi: t.vi, from }
      : { k: 'target', kind: 'mini', tab: t.tab, nl: t.item.nl, en: t.item.en, from };
  }

  let busy = false;
  function goTab(tab) {
    if (curTab() === tab) return;
    busy = true;
    try { if (window.UiShell) UiShell.go(tab); else document.querySelector('.tab-btn[data-tab="' + tab + '"]').click(); }
    finally { busy = false; }
  }
  function flash(el) {
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    el.classList.remove('wl-flash'); void el.offsetWidth; el.classList.add('wl-flash');
    setTimeout(() => el.classList.remove('wl-flash'), 1700);
  }

  function show(T) {      // navigate to a serialized target (no history change)
    const tab = T.kind === 'verb' ? 'verbs' : T.tab;
    goTab(tab);
    if (T.kind === 'verb') {
      if (verbSub() !== 'table') setVerbView('table');
      flash(window.VerbsPlus && VerbsPlus.focus ? VerbsPlus.focus(T.vi) : null);
      return;
    }
    if (miniSub(tab) !== 'vocab') toggleMiniView(tab, 'vocab');
    const item = findItem(tab, T.nl, T.en);
    const loc = item && locate(tab, item);
    if (!loc) { toast('“' + T.nl + '” is hidden by a filter on this page'); return; }
    const compact = document.body.classList.contains('compact') || (window.APP && APP.viewMode === 'compact');
    if (!compact) {
      const cid = 'mini_' + tab + '_' + loc.s + '_' + loc.i;
      const sd = document.getElementById(cid + '_sent');
      const card = sd && sd.closest('.vocab-card');
      if (card) { if (typeof revealCell === 'function') revealCell(cid); flash(card); }
      return;
    }
    const fp = window.MiniPlus && MiniPlus.instances && MiniPlus.instances[tab];
    if (!fp || !fp.view) return;
    const r = fp.view.findIndex(x => x.id === 's' + loc.s + '_' + loc.i);
    const tr = r >= 0 && fp.el && fp.el.querySelector('tr.fp-row[data-r="' + r + '"]');
    if (!tr) { toast('Scroll down to find “' + T.nl + '”'); return; }
    const head = tr.querySelector('td.fp-head.tap');
    if (head && !(tr.nextElementSibling && /fp-detail/.test(tr.nextElementSibling.className))) head.click();
    flash(tr);
  }

  function jump(t) {
    const S = spot();
    const T = ref(t, S.tab);
    try { history.replaceState({ wl: S }, '', '#' + S.tab); history.pushState({ wl: T }, '', '#' + tabOf(t)); } catch (e) {}
    show(T);
    try { history.replaceState({ wl: T }, '', '#' + tabOf(t)); } catch (e) {}   // app-plus' tab click nulls the state
    pill(S.tab);
  }

  function restore(S) {
    closePop();
    goTab(S.tab);
    if (S.vg && window.VerbsPlus && VerbsPlus.state) {
      const st = VerbsPlus.state;
      const same = st.group === S.vg.group && st.q === S.vg.q &&
        JSON.stringify(st.chips[st.group] || []) === JSON.stringify(S.vg.chips);
      if (!same) quiet(() => VerbsPlus.setGroup(S.vg.group, S.vg.chips, S.vg.q));
    }
    if (S.tab === 'verbs' && S.sub && verbSub() !== S.sub) quiet(() => setVerbView(S.sub));
    else if (window.MINI_TABS && MINI_TABS[S.tab] && S.sub && miniSub(S.tab) !== S.sub) quiet(() => toggleMiniView(S.tab, S.sub));
    try { history.replaceState({ wl: S }, '', '#' + S.tab); } catch (e) {}
    try { localStorage.setItem('leervlaams_tab', JSON.stringify(S.tab)); } catch (e) {}
    const y = S.y || 0;
    const to = () => window.scrollTo({ top: y, behavior: 'instant' });
    to(); requestAnimationFrame(() => { to(); setTimeout(to, 60); });
    pill(null);
  }

  window.addEventListener('popstate', e => {
    const w = e.state && e.state.wl;
    if (!w) return;
    if (w.k === 'spot') restore(w);
    else if (w.k === 'target') { show(w); try { history.replaceState({ wl: w }, '', location.hash); } catch (x) {} pill(w.from); }
  });

  // ⬅ Back pill (and hide it when the user switches tabs by hand)
  let pillEl = null;
  function pill(fromTab) {
    if (!pillEl) {
      pillEl = document.createElement('button');
      pillEl.type = 'button';
      pillEl.className = 'wl-back';
      pillEl.onclick = () => history.back();
      document.body.appendChild(pillEl);
    }
    if (!fromTab) { pillEl.classList.remove('on'); return; }
    pillEl.textContent = '⬅ Back to ' + tabName(fromTab);
    pillEl.classList.add('on');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.tab-btn, [data-go], [data-action]');
    if (b && !busy && pillEl) pillEl.classList.remove('on');
  });

  let toastT = null;
  function toast(msg) {
    let el = document.querySelector('.wl-toast');
    if (!el) { el = document.createElement('div'); el.className = 'wl-toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600);
  }

  // ───────────────────────── styles ─────────────────────────
  const st = document.createElement('style');
  st.id = 'word-links-style';
  st.textContent = `
    .wl { cursor: pointer; border-radius: 3px; text-decoration: none; }
    .wl:focus-visible { outline: 2px solid var(--accent, #4f7cff); outline-offset: 1px; }
    @media (hover: hover) { .wl:hover { text-decoration: underline dotted; text-underline-offset: 3px; text-decoration-thickness: 1.5px; } }
    .wl:active { background: color-mix(in srgb, var(--accent, #4f7cff) 16%, transparent); }
    .wl-pop { position: absolute; z-index: 10050; width: min(340px, calc(100vw - 16px)); background: var(--surface, #fff);
      color: var(--text, #1d2433); border: 1px solid var(--border2, #d5dbe5); border-radius: 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,.18); padding: 8px 8px 6px; font-family: Inter, system-ui, sans-serif; font-size: .86rem; }
    .wl-head { display: flex; align-items: center; justify-content: space-between; padding: 2px 6px 6px; }
    .wl-word { font-weight: 700; font-size: .95rem; }
    .wl-x { border: 0; background: none; color: inherit; opacity: .6; cursor: pointer; font-size: .95rem; padding: 2px 6px; }
    .wl-row { display: flex; align-items: center; gap: 8px; padding: 6px; border-top: 1px solid var(--border, #e6eaf0); }
    .wl-em { font-size: 1.25rem; width: 1.6em; text-align: center; flex: none; }
    .wl-txt { flex: 1; min-width: 0; line-height: 1.3; }
    .wl-en { color: var(--text2, #5b6477); }
    .wl-where { display: block; font-size: .74rem; color: var(--text2, #5b6477); opacity: .85; }
    .wl-go { flex: none; border: 0; border-radius: 999px; padding: 5px 12px; cursor: pointer; font-weight: 600;
      background: var(--accent, #4f7cff); color: #fff; font-size: .8rem; }
    .wl-here, .wl-note { flex: none; font-size: .74rem; color: var(--text2, #5b6477); }
    .wl-note { padding: 4px 6px 2px; }
    .wl-flash { animation: wlFlash 1.6s ease-out; }
    @keyframes wlFlash { 0%, 35% { box-shadow: 0 0 0 3px var(--accent, #4f7cff); background-color: color-mix(in srgb, var(--accent, #4f7cff) 12%, transparent); } 100% { box-shadow: 0 0 0 0 transparent; } }
    .wl-back { position: fixed; left: 50%; bottom: 18px; transform: translate(-50%, 140%); opacity: 0; z-index: 10040;
      border: 0; border-radius: 999px; padding: 9px 18px; font: 600 .86rem Inter, system-ui, sans-serif; cursor: pointer;
      background: var(--text, #1d2433); color: var(--surface, #fff); box-shadow: 0 6px 20px rgba(0,0,0,.25);
      transition: transform .2s, opacity .2s; pointer-events: none; }
    .wl-back.on { transform: translate(-50%, 0); opacity: 1; pointer-events: auto; }
    .wl-toast { position: fixed; left: 50%; top: 76px; transform: translateX(-50%); z-index: 10060; opacity: 0; pointer-events: none;
      background: var(--text, #1d2433); color: var(--surface, #fff); padding: 8px 14px; border-radius: 10px; font: 500 .84rem Inter, system-ui, sans-serif;
      transition: opacity .2s; max-width: calc(100vw - 24px); }
    .wl-toast.on { opacity: 1; }
    @media (max-width: 720px) { .wl-back { bottom: calc(76px + env(safe-area-inset-bottom, 0px)); } }
  `;
  document.head.appendChild(st);

  const WL = window.WordLinks = { index, build, linkify, jump: t => jump(t), show, restore, stats: null };
})();
