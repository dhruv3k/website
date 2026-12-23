// ux-nav.js: one bottom bar on every screen size (Home · Vocabulary · Practice · Search; Home also lists every section), a
// Layout (Cards / Table) as one global setting in ⚙️, search in a sheet (words + sentences), and some
// tidying: no in-page Vocabulary/Exercises toggle, no colour legends, 🔊 buttons in a fixed spot, a label
// beside every dropdown. Loads after ui-shell and ux-dropdowns (file name order).
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };

  const isMini = t => !!(window.MINI_TABS && MINI_TABS[t]);
  const hasViews = t => t === 'verbs' || isMini(t);
  function curTab() { const p = $('.tab-panel.active'); return p ? p.id.replace(/^tab-/, '') : 'start'; }
  const vis = id => { const e = document.getElementById(id); return !!e && e.style.display !== 'none'; };
  function sub(t) {
    if (t === 'verbs') return vis('verb-exercise-view') ? 'practice' : 'vocab';
    if (isMini(t)) return vis('mini-exercise-' + t) ? 'practice' : 'vocab';
    return '';
  }
  function go(t) { if (curTab() === t) return; if (window.UiShell && UiShell.go) UiShell.go(t); else { const b = $('.tab-btn[data-tab="' + t + '"]'); if (b) b.click(); } }
  // the page Vocabulary / Practice act on: this one, or the last word page you had open
  function target() {
    const t = curTab();
    if (hasViews(t)) return t;
    const last = lsGet('leervlaams_ui_last', null);
    return hasViews(last) ? last : 'verbs';
  }
  const layout = () => (window.APP && APP.viewMode === 'compact' ? 'table' : 'cards');

  // ───────────────────────── Vocabulary / Practice ─────────────────────────
  function showVocab() {
    const t = target(); go(t);
    if (t === 'verbs') {
      if (sub(t) === 'practice' || (layout() === 'cards') !== vis('verb-card-view')) setVerbView(layout() === 'cards' ? 'cards' : 'table');
    } else if (sub(t) !== 'vocab') toggleMiniView(t, 'vocab');
    window.scrollTo(0, 0); sync();
  }
  function showPractice() {
    const t = target(); go(t);
    if (sub(t) !== 'practice') { if (t === 'verbs') setVerbView('exercises'); else toggleMiniView(t, 'exercises'); }
    window.scrollTo(0, 0); sync();
  }

  function buildBar() {
    const bn = $('#ui-bottom');
    if (!bn || bn.dataset.lv) return;
    bn.dataset.lv = '1';
    bn.innerHTML = [
      ['go:start', '🏠', 'Home'], ['lv-vocab', '📖', 'Vocabulary'],
      ['lv-practice', '🎯', 'Practice'], ['lv-search', '🔍', 'Search']
    ].map(([a, i, l]) => '<button type="button" data-action="' + a + '"><span class="ui-bn-ico" aria-hidden="true">' + i +
      '</span><span class="ui-bn-lbl">' + l + '</span></button>').join('');
  }
  let syncing = false;
  function sync() {
    syncing = true;
    try { syncNow(); } finally { Promise.resolve().then(() => { syncing = false; }); }
  }
  function syncNow() {
    const t = curTab(), s = sub(t);
    $$('#ui-bottom [data-action]').forEach(b => {
      const a = b.dataset.action;
      b.classList.toggle('active', (a === 'go:start' && t === 'start') || (a === 'lv-vocab' && s === 'vocab') ||
        (a === 'lv-practice' && s === 'practice') ||(a === 'lv-search' && !!$('#lv-search.open')));
    });
  }
  const later = () => requestAnimationFrame(() => requestAnimationFrame(sync));

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('#ui-bottom [data-action]');
    if (a) {
      const act = a.dataset.action;
      if (act === 'lv-vocab') { closeSearch(); showVocab(); return; }
      if (act === 'lv-practice') { closeSearch(); showPractice(); return; }
      if (act === 'lv-search') { if ($('#lv-search.open')) closeSearch(); else openSearch(); sync(); return; }
      closeSearch();
    }
    later();
  });
  window.addEventListener('popstate', later);
  window.addEventListener('hashchange', later);

  // ───────────────────────── Layout: Cards / Table (one global setting in ⚙️) ─────────────────────────
  // app-plus' View Full/Compact buttons, relabelled: Full = 🃏 Cards, Compact = 📊 Table (word pages and Verbs).
  function relabelSettings() {
    const f = $('#settings-menu [data-view-mode="full"]'), c = $('#settings-menu [data-view-mode="compact"]');
    if (f && f.textContent !== '🃏 Cards') f.textContent = '🃏 Cards';
    if (c && c.textContent !== '📊 Table') c.textContent = '📊 Table';
    const line = f && f.closest('.set-line');
    const k = line ? $('.set-k', line) : null;
    if (k && k.textContent !== 'Layout') k.textContent = 'Layout';
    // before ux-dropdowns rebuilds the menu into lines: the "View:" label
    $$('#settings-menu .ctrl-label').forEach(l => { if (/^view:?$/i.test(l.textContent.trim())) l.textContent = 'Layout:'; });
    ensureEnLine();
  }
  // Verbs follows the setting while its word list is shown (Cards view or the compact table)
  function applyVerbLayout() {
    if (curTab() !== 'verbs' || sub('verbs') !== 'vocab' || typeof setVerbView !== 'function') return;
    const want = layout() === 'cards' ? 'cards' : 'table';
    if ((want === 'cards') !== vis('verb-card-view')) setVerbView(want);
  }
  document.addEventListener('app:viewmodechange', () => { applyVerbLayout(); later(); });

  // ───────────────────────── English: shown / blurred (one global setting in ⚙️) ─────────────────────────
  // localStorage leervlaams_hide_en; form-practice tables follow it (event app:hideenchange), cards blur via body.lv-noen.
  // A blurred line is revealed by tapping it.
  const hideEn = () => !!lsGet('leervlaams_hide_en', false);
  function applyHideEn() {
    document.body.classList.toggle('lv-noen', hideEn());
    $$('.lv-en-btn').forEach(b => b.classList.toggle('active', (b.dataset.hideEn === '1') === hideEn()));
  }
  function setHideEn(on) {
    try { localStorage.setItem('leervlaams_hide_en', JSON.stringify(!!on)); } catch (e) {}
    $$('.card-en.show, .tvc-en.show, .story-intro-body p.show').forEach(x => x.classList.remove('show'));
    applyHideEn();
    let ev;
    try { ev = new CustomEvent('app:hideenchange', { detail: { hide: !!on } }); } catch (e) { ev = new Event('app:hideenchange'); }
    document.dispatchEvent(ev);
  }
  function ensureEnLine() {
    const sm = $('#settings-menu');
    if (!sm || !sm.classList.contains('set-compact') || $('.lv-en-line', sm)) return;
    const lay = $('[data-view-mode]', sm), after = lay && lay.closest('.set-line');
    const row = document.createElement('div');
    row.className = 'set-line lv-en-line';
    row.innerHTML = '<span class="set-k">English</span><div class="set-seg" role="group" aria-label="English">' +
      '<button type="button" class="ctrl-btn lv-en-btn" data-hide-en="0">🦁 Show</button>' +
      '<button type="button" class="ctrl-btn lv-en-btn" data-hide-en="1">🙈 Hide</button></div>';
    if (after) after.after(row); else sm.insertBefore(row, $('.set-tools', sm));
    applyHideEn();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.lv-en-btn');
    if (b) { setHideEn(b.dataset.hideEn === '1'); return; }
    const en = e.target.closest && e.target.closest('body.lv-noen .card-en:not(.show), body.lv-noen .tvc-en:not(.show), body.lv-noen .story-intro-body p + p:not(.show)');
    if (en) { en.classList.add('show'); e.preventDefault(); e.stopPropagation(); }
  }, true);

  // ───────────────────────── Search sheet ─────────────────────────
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.,!?;:"“”()]/g, ' ').replace(/\s+/g, ' ').trim(); }
  let WORDS = null;   // [{key, nkey, en, t: target}]
  function words() {
    if (WORDS) return WORDS;
    WORDS = [];
    const seen = new Set();
    const add = (key, t) => {
      const id = t.kind === 'verb' ? 'v' + t.vi : 'm' + t.tab + '|' + t.item.nl + '|' + t.item.en;
      const en = t.kind === 'verb' ? (VERB_DATA.verbs[t.vi] || {}).en : t.item.en;
      WORDS.push({ key, nkey: norm(key), id, en: String(en || ''), nen: norm(en), t });
      seen.add(id);
    };
    try { WordLinks.index().forEach((ts, key) => ts.forEach(t => add(key, t))); } catch (e) {}
    return WORDS;
  }
  function label(t) {
    if (t.kind === 'verb') { const v = VERB_DATA.verbs[t.vi] || {}; return { emoji: v.emoji || '🔤', nl: v.nl, en: v.en, where: 'Verbs' + (v.lvl ? ' · ' + v.lvl : '') }; }
    const cfg = MINI_TABS[t.tab] || {};
    return { emoji: t.item.emoji || '🔤', nl: t.item.nl, en: t.item.en, where: String(cfg.title || t.tab).replace(/<[^>]+>/g, '') };
  }
  function searchWords(q) {
    const nq = norm(q); if (!nq) return [];
    const hits = new Map();   // target id → {score, form, t}
    words().forEach(w => {
      let sc = -1;
      if (w.nkey === nq) sc = 0;
      else if (w.nkey.startsWith(nq) || w.nen === nq || w.nen === 'to ' + nq) sc = 1;
      else if (w.nen.split(/[\s\/]+/).indexOf(nq) >= 0 || (' ' + w.nen).indexOf(' to ' + nq) >= 0) sc = 2;
      else if (nq.length >= 3 && w.nkey.indexOf(nq) >= 0) sc = 3;
      else if (nq.length >= 3 && w.nen.indexOf(nq) >= 0) sc = 4;
      if (sc < 0) return;
      const own = w.t.kind === 'verb' ? norm(VERB_DATA.verbs[w.t.vi].nl) === w.nkey : norm(typeof miniExerciseWord === 'function' ? miniExerciseWord(w.t.item.nl) : w.t.item.nl) === w.nkey;
      const h = hits.get(w.id);
      if (!h || sc < h.sc || (sc === h.sc && own)) hits.set(w.id, { sc, form: own ? '' : w.key, t: w.t, rank: w.t.kind === 'verb' ? (VERB_DATA.verbs[w.t.vi]._vpPos || 9999) : 5000 });
    });
    return [...hits.values()].sort((a, b) => a.sc - b.sc || a.rank - b.rank).slice(0, 14);
  }
  function searchSents(q) {
    const nq = String(q || '').trim().toLowerCase();
    if (nq.length < 2) return [];
    let all = []; try { all = ALL_SENTENCES; } catch (e) {}
    const out = [];
    // whole words only: "ging" finds "ik ging", not "verrassing"
    const re = new RegExp('(^|[^\\p{L}])' + nq.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'iu');
    for (const m of all) {
      if (re.test(m.sent.nl) || re.test(m.sent.en)) { out.push(m); if (out.length >= 10) break; }
    }
    return out;
  }
  let found = [];
  function renderSearch() {
    const box = $('#lv-search-res'), q = $('#lv-search-in').value;
    if (!q.trim()) { box.innerHTML = '<div class="lv-s-empty">Type a Dutch word in any form (<i>ging</i>, <i>kinderen</i>, <i>mooiste</i>) or an English word.</div>'; return; }
    found = searchWords(q);
    const sents = searchSents(q);
    let html = '';
    if (found.length) html += '<div class="lv-s-h">Words</div>' + found.map((h, i) => {
      const L = label(h.t);
      return '<button type="button" class="lv-s-w" data-i="' + i + '"><span class="lv-s-e">' + esc(L.emoji) + '</span><span class="lv-s-t"><b>' + esc(L.nl) + '</b>' +
        (h.form ? ' <span class="lv-s-f">(' + esc(h.form) + ')</span>' : '') + '<span class="lv-s-en">' + esc(L.en) + '</span></span><span class="lv-s-where">' + esc(L.where) + '</span></button>';
    }).join('');
    if (sents.length) html += '<div class="lv-s-h">Sentences</div>' + sents.map(m => {
      const nl = typeof substituteNames === 'function' ? substituteNames(m.sent.nl) : m.sent.nl;
      const en = typeof substituteNames === 'function' ? substituteNames(m.sent.en) : m.sent.en;
      return '<div class="lv-s-s"><div class="lv-s-meta">' + esc(m.tab) + ' › ' + esc(m.category) + '</div><div class="lv-s-nl">' +
        (typeof highlightSentence === 'function' ? highlightSentence(nl) : esc(nl)) + '</div><div class="lv-s-en">' + esc(en) + '</div></div>';
    }).join('');
    box.innerHTML = html || '<div class="lv-s-empty">Nothing found for “' + esc(q) + '”.</div>';
  }
  function openSearch() {
    let s = $('#lv-search');
    if (!s) {
      s = document.createElement('div');
      s.id = 'lv-search'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', 'Search');
      s.innerHTML = '<div class="lv-s-top"><span class="lv-s-ico">🔍</span><input id="lv-search-in" type="search" autocomplete="off" placeholder="Search words and sentences, Dutch or English…">' +
        '<button type="button" class="ui-icon-btn lv-s-x" aria-label="Close">✕</button></div><div id="lv-search-res"></div>';
      document.body.appendChild(s);
      let tm = 0;
      $('#lv-search-in').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(renderSearch, 120); });
      $('#lv-search-in').addEventListener('keydown', e => { if (e.key === 'Enter' && found[0]) { e.preventDefault(); pick(0); } });
      s.addEventListener('click', e => {
        if (e.target.closest('.lv-s-x')) { closeSearch(); sync(); return; }
        const w = e.target.closest('.lv-s-w');
        if (w) pick(+w.dataset.i);
      });
    }
    s.classList.add('open'); document.body.classList.add('lv-search-open');
    renderSearch();
    const inp = $('#lv-search-in'); inp.focus(); inp.select();
  }
  function pick(i) {
    const h = found[i]; if (!h) return;
    closeSearch();
    try { WordLinks.jump(h.t); } catch (e) { console.error(e); }
    later();
  }
  function closeSearch() { const s = $('#lv-search'); if (s) s.classList.remove('open'); document.body.classList.remove('lv-search-open'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#lv-search.open')) { closeSearch(); sync(); } });
  window.toggleSearchBar = function (force) { if (force === false) closeSearch(); else openSearch(); };   // old 🔍 entry points

  // ───────────────────────── styles ─────────────────────────
  const css = `
  /* one bottom bar on every screen: phones full width, wider screens a floating bar */
  #ui-bottom { display: flex !important; position: fixed; left: 0; right: 0; bottom: 0; z-index: 320;
    background: var(--glass, rgba(255,255,255,.9)); -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px);
    border-top: 1px solid var(--border); padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px)); }
  #ui-bottom button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; border: 0; background: transparent;
    color: var(--text3); font-size: .68rem; font-weight: 600; padding: 4px 0; border-radius: 12px; cursor: pointer; min-width: 0; }
  #ui-bottom .ui-bn-ico { font-size: 1.25rem; line-height: 1.2; filter: grayscale(.6); opacity: .8; transition: filter .15s, opacity .15s, transform .15s; }
  #ui-bottom button.active { color: var(--pri-text, var(--pri)); }
  #ui-bottom button.active .ui-bn-ico { filter: none; opacity: 1; transform: translateY(-1px); }
  #ui-bottom button:hover { background: var(--surface2); }
  .tab-panel { padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px)) !important; }
  @media (min-width: 721px) {
    #ui-bottom { left: 50%; right: auto; transform: translateX(-50%); bottom: 14px; width: min(560px, calc(100vw - 32px));
      border: 1px solid var(--border); border-radius: 18px; padding: 6px; box-shadow: var(--shadow-lg, 0 10px 30px rgba(0,0,0,.15)); }
    #ui-bottom button { flex-direction: row; justify-content: center; gap: 6px; font-size: .8rem; padding: 8px 4px; }
    #ui-bottom .ui-bn-ico { font-size: 1.05rem; }
  }
  /* views are switched from the bottom bar */
  #verb-sticky-controls, .mini-view-toggle { display: none !important; }
  /* search lives in the bottom bar */
  #search-toggle-btn, #search-wrap { display: none !important; }
  #vp-groupbar .vp-search:placeholder-shown:not(:focus) { display: none !important; }
  /* the colour legends are gone */
  .legend, .hl-legend { display: none !important; }
  /* every dropdown keeps its label, on phones too */
  .dd-k { display: inline !important; }
  .ms-bar .dd-row, #vp-groupbar .dd-row { flex-wrap: wrap !important; }
  /* English hidden (⚙️ English): blurred on cards too, tap to reveal one */
  body.lv-noen .card-en:not(.show), body.lv-noen .tvc-en:not(.show), body.lv-noen .story-intro-body p + p:not(.show) { filter: blur(4px); opacity: .7; cursor: pointer; user-select: none; }
  /* 🔊 in a fixed spot: top-left corner of a card, right edge of a table's word cell */
  .vocab-card { position: relative; }
  .vocab-card > .card-nl > .speak-btn { position: absolute; top: 6px; left: 6px; margin: 0; z-index: 2; }
  .mp-compact td.fp-head { position: relative; padding-right: 40px !important; }
  .mp-compact td.fp-head .speak-btn { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); margin: 0; }
  .mp-compact td.fp-head .speak-btn:active { transform: translateY(-50%) scale(.92); }
  /* search sheet */
  #lv-search { display: none; position: fixed; z-index: 330; left: 50%; transform: translateX(-50%); width: min(640px, calc(100vw - 16px));
    top: calc(var(--header-h, 56px) + 8px); bottom: calc(78px + env(safe-area-inset-bottom, 0px)); background: var(--surface); color: var(--text);
    border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow-lg, 0 10px 30px rgba(0,0,0,.2)); flex-direction: column; overflow: hidden; }
  #lv-search.open { display: flex; }
  .lv-s-top { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--border); }
  #lv-search-in { flex: 1; min-width: 0; border: 1.5px solid var(--border2); border-radius: 12px; padding: 9px 12px; font: 500 .95rem Inter, system-ui, sans-serif;
    background: var(--surface2); color: var(--text); }
  #lv-search-in:focus { outline: none; border-color: var(--pri); }
  #lv-search-res { overflow: auto; padding: 6px 10px 12px; flex: 1; }
  .lv-s-h { font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--text3); margin: 10px 4px 4px; }
  .lv-s-w { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; border: 0; background: none; color: var(--text);
    padding: 8px; border-radius: 10px; cursor: pointer; font: inherit; }
  .lv-s-w:hover, .lv-s-w:focus-visible { background: var(--surface2); }
  .lv-s-e { font-size: 1.4rem; width: 32px; text-align: center; flex: none; }
  .lv-s-t { flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 6px; }
  .lv-s-f { color: var(--text3); font-size: .85em; }
  .lv-s-en { flex-basis: 100%; color: var(--text2); font-size: .82rem; }
  .lv-s-where { font-size: .72rem; color: var(--text3); background: var(--surface2); border-radius: 8px; padding: 2px 8px; white-space: nowrap; flex: none; }
  .lv-s-s { padding: 8px; border-bottom: 1px solid var(--border); }
  .lv-s-meta { font-size: .7rem; color: var(--text3); }
  .lv-s-nl { font-weight: 600; margin: 2px 0; }
  .lv-s-en { color: var(--text2); font-size: .85rem; }
  .lv-s-empty { color: var(--text3); padding: 18px 8px; text-align: center; font-size: .9rem; }
  `;
  function addCss() {
    let st = document.getElementById('ux-nav-style');
    if (!st) { st = document.createElement('style'); st.id = 'ux-nav-style'; st.textContent = css; }
    document.head.appendChild(st);   // stay last
  }

  function init() {
    addCss();
    buildBar();
    relabelSettings();
    applyHideEn();
    // tab switches (ui-shell marks its own buttons) and view switches: re-sync the bar
    const mo2 = new MutationObserver(later);
    $$('.tab-panel').forEach(p => mo2.observe(p, { attributes: true, attributeFilter: ['class'] }));
    ['verb-exercise-view', 'verb-card-view', 'verb-table-view'].concat(Object.keys(window.MINI_TABS || {}).map(t => 'mini-exercise-' + t)).forEach(id => {
      const e = document.getElementById(id); if (e) mo2.observe(e, { attributes: true, attributeFilter: ['style'] });
    });
    // ui-shell still marks "Learn" on every tab change: put our state back (no loop: sync changes nothing twice)
    const bn = $('#ui-bottom');
    if (bn) new MutationObserver(() => { if (!syncing) sync(); }).observe(bn, { attributes: true, subtree: true, attributeFilter: ['class'] });
    sync();
  }
  init();
  window.addEventListener('load', () => { addCss(); buildBar(); relabelSettings(); sync(); });
  // ux-dropdowns rebuilds ⚙️ into one line per setting shortly after start: relabel again then
  [300, 1000, 2500].forEach(ms => setTimeout(relabelSettings, ms));
  window.UxNav = { sync, showVocab, showPractice, openSearch, closeSearch, searchWords };
})();
