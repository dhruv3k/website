// ─── ui-shell.js (2026-12-22 redesign) ───
// Light, calm look for the whole app, layered on top of the original CSS (nothing removed):
//  1. Design tokens + restyle of every existing component (light), plus dark mode:
//     html[data-ui="dark"] — 'auto' follows the system, overridable in ⚙️ (localStorage 'leervlaams_ui').
//  2. Shell: light top bar (brand → Home, current-section button → navigator, search, ⚙️),
//     a Home screen (#tab-start, data-tab="start") with tiles for every tab, a navigator sheet,
//     and a bottom tab bar on phones (Home · Learn · Practise · Search · More).
//  3. Compact cells/cards: hidden example sentences take no space until tapped (they used to be
//     pre-rendered under an opaque cover, which made every row/card very tall).
// Old navigation (.tab-btn buttons in the Grammar/Topics drawers) stays in the DOM, hidden, and is
// still what actually switches tabs, so app-plus (tab memory) and every other module keep working.
(function () {
  'use strict';
  if (window.__uiShell) return;
  window.__uiShell = true;

  const LS_UI = 'leervlaams_ui';        // 'auto' | 'light' | 'dark'
  const LS_LAST = 'leervlaams_ui_last';  // last real (non-home) tab, for "Continue"
  const LS_RECENT = 'leervlaams_ui_recent'; // recently opened tabs, newest first (Home)
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const fmt = n => Number(n || 0).toLocaleString('en');

  // ───────────────────────── 1. appearance ─────────────────────────
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function uiPref() { const p = ls.get(LS_UI, 'auto'); return p === 'light' || p === 'dark' ? p : 'auto'; }
  function applyAppearance() {
    const p = uiPref();
    const dark = p === 'dark' || (p === 'auto' && mq && mq.matches);
    document.documentElement.setAttribute('data-ui', dark ? 'dark' : 'light');
    const meta = $('meta[name="theme-color"]') || (() => {
      const m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); return m;
    })();
    meta.content = dark ? '#0f1420' : '#ffffff';
    $$('[data-ui-pref]').forEach(b => b.classList.toggle('active', b.dataset.uiPref === p));
    const t = $('#ui-theme-btn');
    if (t) { t.textContent = dark ? '☀️' : '🌙'; t.title = dark ? 'Switch to light' : 'Switch to dark'; }
  }
  function setPref(p) { ls.set(LS_UI, p); applyAppearance(); }
  if (mq) { try { mq.addEventListener('change', applyAppearance); } catch (e) { mq.addListener && mq.addListener(applyAppearance); } }
  applyAppearance();

  // ───────────────────────── 2. tab catalogue ─────────────────────────
  const GRAMMAR = [
    ['verbs', '🏃', 'Verbs', 'All tenses of every verb'],
    ['connectors', '🔗', 'Connectors', 'en, maar, omdat, want…'],
    ['pronouns', '👤', 'Pronouns', 'ik, mij, mijn, zich…'],
    ['adjectives', '🎨', 'Adjectives', 'groot · groter · grootst'],
    ['determiners', '👉', 'Determiners', 'deze, die, elk, geen…'],
    ['prepositions', '📍', 'Prepositions', 'in, op, aan, bij…'],
    ['nouns', '📦', 'Nouns', 'de/het, plurals, -je']
  ];
  function miniCount(t) {
    const cfg = window.MINI_TABS && MINI_TABS[t];
    if (!cfg || !cfg.sections) return 0;
    return cfg.sections.reduce((n, s) => n + ((s.items && s.items.length) || 0), 0);
  }
  function splitEmoji(text) {
    const m = String(text).trim().match(/^(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)\s*(.*)$/u);
    return m ? [m[1], m[2]] : ['📘', String(text).trim()];
  }
  function catalogue() {
    const verbsN = (window.VERB_DATA && VERB_DATA.verbs && VERB_DATA.verbs.length) || 0;
    const grammar = GRAMMAR.filter(g => $('.tab-btn[data-tab="' + g[0] + '"]')).map(g => ({
      tab: g[0], emoji: g[1], name: g[2], desc: g[3],
      meta: g[0] === 'verbs' ? fmt(verbsN) + ' verbs' : fmt(miniCount(g[0])) + ' words'
    }));
    const topics = [], listen = [];
    $$('#topics-menu .tab-btn').forEach(b => {
      const t = b.dataset.tab, [emoji, name] = splitEmoji(b.textContent);
      if (t === 'listening') {
        const n = $$('#tab-listening .listen-card').length;
        listen.push({ tab: t, emoji, name, desc: 'Videos, stories and quizzes', meta: n + ' lessons' });
      } else {
        topics.push({ tab: t, emoji, name, desc: '', meta: fmt(miniCount(t)) + ' words' });
      }
    });
    return { grammar, topics, listen };
  }
  function tabInfo(t) {
    if (t === 'start') return { tab: 'start', emoji: '🏠', name: 'Home' };
    const c = catalogue();
    return [...c.grammar, ...c.topics, ...c.listen].find(x => x.tab === t) || { tab: t, emoji: '📘', name: t };
  }
  function tileHtml(it, small) {
    return '<button type="button" class="ui-tile' + (small ? ' ui-tile-sm' : '') + '" data-go="' + esc(it.tab) + '">'
      + '<span class="ui-tile-emoji" aria-hidden="true">' + it.emoji + '</span>'
      + '<span class="ui-tile-text"><span class="ui-tile-name">' + esc(it.name) + '</span>'
      + (it.desc && !small ? '<span class="ui-tile-desc">' + esc(it.desc) + '</span>' : '')
      + '<span class="ui-tile-meta">' + esc(it.meta || '') + '</span></span></button>';
  }

  // ───────────────────────── 3. navigation ─────────────────────────
  function currentTab() {
    if ($('#tab-start') && $('#tab-start').classList.contains('active')) return 'start';
    const b = $('.tab-btn.active');
    return b ? b.dataset.tab : 'verbs';
  }
  function go(tab, sub) {
    closeNav();
    if (typeof toggleHeaderMenu === 'function') toggleHeaderMenu(null);
    const btn = $('.tab-btn[data-tab="' + tab + '"]');
    if (!btn) return;
    btn.click();
    if (sub === 'exercises') practise(tab);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  function practise(tab) {
    tab = tab || currentTab();
    if (tab === 'start' || tab === 'listening') { go('verbs'); tab = 'verbs'; }
    if (tab === 'verbs' && typeof setVerbView === 'function') setVerbView('exercises');
    else if (window.MINI_TABS && MINI_TABS[tab] && typeof toggleMiniView === 'function') toggleMiniView(tab, 'exercises');
  }
  window.uiGo = go;

  // Hidden tab button for Home so app-plus' tab memory (#start / leervlaams_tab) can restore it.
  function addHomeTab() {
    if ($('#tab-start')) return;
    const holder = document.createElement('div');
    holder.hidden = true;
    holder.innerHTML = '<button class="tab-btn" data-tab="start">🏠 Home</button>';
    $('#header-bar').appendChild(holder);
    const homeBtn = holder.firstChild;
    homeBtn.addEventListener('click', () => {
      $$('.tab-btn').forEach(b => b.classList.remove('active'));
      homeBtn.classList.add('active');
      $$('.tab-panel').forEach(p => p.classList.remove('active'));
      $('#tab-start').classList.add('active');
      if (typeof toggleHeaderMenu === 'function') toggleHeaderMenu(null);
      try { localStorage.setItem('leervlaams_tab', JSON.stringify('start')); history.replaceState(null, '', '#start'); } catch (e) {}
      onTabChange();
    });
    const panel = document.createElement('div');
    panel.id = 'tab-start';
    panel.className = 'tab-panel';
    const first = $('.tab-panel');
    first.parentNode.insertBefore(panel, first);
    // First visit (nothing saved, no deep link): start on Home instead of the big verb table.
    if (!location.hash && localStorage.getItem('leervlaams_tab') == null) {
      try { localStorage.setItem('leervlaams_tab', JSON.stringify('start')); } catch (e) {}
    }
  }

  function renderHome() {
    const panel = $('#tab-start');
    if (!panel) return;
    const c = catalogue();
    const last = ls.get(LS_LAST, null);
    const lastInfo = last && last !== 'start' && $('.tab-btn[data-tab="' + last + '"]') ? tabInfo(last) : null;
    const sentN = (window.VerbsPlus && VerbsPlus.stats && VerbsPlus.stats.sentences) || 0;
    const wordsN = [...c.grammar, ...c.topics].reduce((n, x) => n + (x.tab === 'verbs' ? 0 : miniCount(x.tab)), 0);
    const verbsN = (window.VERB_DATA && VERB_DATA.verbs.length) || 0;
    const hour = new Date().getHours();
    const hi = hour < 12 ? 'Goeiemorgen' : hour < 18 ? 'Goeiemiddag' : 'Goeienavond';
    const recent = (ls.get(LS_RECENT, []) || []).filter(t => t !== last && $('.tab-btn[data-tab="' + t + '"]')).slice(0, 6).map(t => {
      const i = tabInfo(t);
      return Object.assign({}, i, { meta: t === 'verbs' ? fmt(verbsN) + ' verbs' : fmt(miniCount(t)) + ' words' });
    });
    panel.innerHTML =
      '<section class="ui-hero">'
      + '<div class="ui-hero-text"><h1 class="ui-hero-hi">' + hi + '! 👋</h1>'
      + '<p class="ui-hero-sub">Learn Flemish Dutch for the office and at home: tap any word to hear it and see it in a sentence.</p></div>'
      + '<div class="ui-hero-actions">'
      + (lastInfo ? '<button type="button" class="ui-btn ui-btn-pri" data-go="' + esc(lastInfo.tab) + '">' + lastInfo.emoji + ' Continue: ' + esc(lastInfo.name) + ' →</button>'
                  : '<button type="button" class="ui-btn ui-btn-pri" data-go="verbs">🏃 Start with verbs →</button>')
      + '<button type="button" class="ui-btn" data-action="practise">🎯 Practise</button>'
      + '<button type="button" class="ui-btn" data-action="search">🔍 Search sentences</button>'
      + '</div>'
      + '<div class="ui-stats">'
      + '<div class="ui-stat"><b>' + fmt(verbsN) + '</b><span>verbs</span></div>'
      + (sentN ? '<div class="ui-stat"><b>' + fmt(sentN) + '</b><span>verb examples</span></div>' : '')
      + '<div class="ui-stat"><b>' + fmt(wordsN) + '</b><span>words &amp; phrases</span></div>'
      + '<div class="ui-stat"><b>' + fmt((c.listen[0] && parseInt(c.listen[0].meta, 10)) || 0) + '</b><span>listening lessons</span></div>'
      + '</div></section>'
      // Home = personal part (recent, tagged, word of the day) + every section below it (Home and Learn are one page)
      + (recent.length ? '<h2 class="ui-h2">Recently opened</h2><div class="ui-tiles ui-tiles-sm">' + recent.map(x => tileHtml(x, true)).join('') + '</div>' : '')
      + (window.HomePlus && HomePlus.html ? HomePlus.html() : '')
      + '<div id="ui-home-all">'
      + [['📚 Grammar', c.grammar], ['🌍 Topics', c.topics], ['🎧 Listening &amp; reading', c.listen]].filter(g => g[1].length)
          .map(g => '<h2 class="ui-h2">' + g[0] + '</h2><div class="ui-tiles ui-tiles-sm">' + g[1].map(x => tileHtml(x, true)).join('') + '</div>').join('')
      + '</div>';
  }

  // Navigator sheet (opened from the section button and the bottom bar).
  function buildNav() {
    if ($('#ui-nav')) return;
    const nav = document.createElement('div');
    nav.id = 'ui-nav';
    nav.className = 'ui-sheet-overlay';
    nav.setAttribute('role', 'dialog');
    nav.setAttribute('aria-modal', 'true');
    nav.setAttribute('aria-label', 'Choose a section');
    nav.innerHTML = '<div class="ui-sheet"><div class="ui-sheet-head">'
      + '<input id="ui-nav-filter" class="ui-input" type="search" placeholder="Find a section…" autocomplete="off">'
      + '<button type="button" class="ui-icon-btn" data-action="close-nav" aria-label="Close">✕</button></div>'
      + '<div id="ui-nav-body" class="ui-sheet-body"></div></div>';
    document.body.appendChild(nav);
    nav.addEventListener('click', e => { if (e.target === nav) closeNav(); });
    $('#ui-nav-filter').addEventListener('input', e => renderNav(e.target.value));
  }
  function renderNav(q) {
    const c = catalogue(), cur = currentTab();
    q = String(q || '').trim().toLowerCase();
    const f = arr => arr.filter(x => !q || (x.name + ' ' + (x.desc || '')).toLowerCase().includes(q));
    const block = (title, arr) => arr.length
      ? '<div class="ui-nav-group"><div class="ui-nav-title">' + title + '</div><div class="ui-tiles ui-tiles-sm">'
        + arr.map(x => tileHtml(x, true).replace('class="ui-tile', 'class="ui-tile' + (x.tab === cur ? ' is-current' : ''))).join('') + '</div></div>'
      : '';
    $('#ui-nav-body').innerHTML =
      '<button type="button" class="ui-nav-home' + (cur === 'start' ? ' is-current' : '') + '" data-go="start">🏠 Home</button>'
      + block('Grammar', f(c.grammar)) + block('Topics', f(c.topics)) + block('Listening &amp; reading', f(c.listen))
      || '<p class="ui-empty">Nothing found.</p>';
  }
  function openNav() {
    buildNav(); renderNav('');
    const nav = $('#ui-nav');
    nav.classList.add('open');
    document.body.classList.add('ui-locked');
    const fi = $('#ui-nav-filter'); fi.value = '';
    if (window.matchMedia('(min-width: 721px)').matches) setTimeout(() => fi.focus(), 50);
  }
  function closeNav() {
    const nav = $('#ui-nav');
    if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); document.body.classList.remove('ui-locked'); }
  }

  // ───────────────────────── 4. shell DOM ─────────────────────────
  function buildShell() {
    const bar = $('#header-bar');
    if (!bar || $('#ui-brand')) return;
    // hide the old Grammar/Topics drawer triggers (their tab buttons stay in the DOM and keep working)
    $$('#grammar-menu-btn, #topics-menu-btn').forEach(b => b.closest('.hdr-menu-wrap').classList.add('ui-old-nav'));

    const brand = document.createElement('button');
    brand.type = 'button'; brand.id = 'ui-brand'; brand.dataset.go = 'start';
    brand.innerHTML = '<span class="ui-brand-mark" aria-hidden="true">🦁</span><span class="ui-brand-name">Leer<b>Vlaams</b></span>';
    bar.insertBefore(brand, bar.firstChild);

    const sec = document.createElement('button');
    sec.type = 'button'; sec.id = 'ui-section-btn'; sec.dataset.action = 'nav';
    sec.setAttribute('aria-haspopup', 'dialog');
    bar.insertBefore(sec, brand.nextSibling);

    const spacer = document.createElement('div'); spacer.className = 'ui-spacer';
    bar.insertBefore(spacer, sec.nextSibling);

    const search = $('#search-toggle-btn');
    if (search) bar.insertBefore(search, spacer.nextSibling);
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button'; themeBtn.id = 'ui-theme-btn'; themeBtn.className = 'hdr-icon-btn'; themeBtn.dataset.action = 'toggle-dark';
    themeBtn.setAttribute('aria-label', 'Light or dark');
    const settingsWrap = $('#settings-menu-btn') && $('#settings-menu-btn').closest('.hdr-menu-wrap');
    bar.insertBefore(themeBtn, settingsWrap || null);

    // Appearance row in ⚙️. The panel moves to <body>: the header's backdrop-filter would make it the
    // containing block of the fixed panel (it was positioned relative to the 57px header, off-screen).
    const sm = $('#settings-menu');
    if (sm && sm.parentElement !== document.body) document.body.appendChild(sm);
    if (sm && window.MutationObserver) new MutationObserver(() => syncSettings()).observe(sm, { attributes: true, attributeFilter: ['class'] });
    if (sm && !$('#ui-appearance', sm)) {
      const row = document.createElement('div');
      row.id = 'ui-appearance'; row.className = 'ui-set-row';
      row.innerHTML = '<span class="ctrl-label">Appearance:</span>'
        + '<button class="ctrl-btn" data-ui-pref="auto">🖥️ Auto</button>'
        + '<button class="ctrl-btn" data-ui-pref="light">☀️ Light</button>'
        + '<button class="ctrl-btn" data-ui-pref="dark">🌙 Dark</button>';
      sm.insertBefore(row, sm.firstChild);
      const sep = document.createElement('div'); sep.className = 'ctrl-sep';
      sm.insertBefore(sep, row.nextSibling);
      const head = document.createElement('div');
      head.className = 'ui-set-head';
      head.innerHTML = '<span>Settings</span><button type="button" class="ui-icon-btn" data-action="close-settings" aria-label="Close">✕</button>';
      sm.insertBefore(head, sm.firstChild);
    }

    // Bottom tab bar (phones)
    const bn = document.createElement('nav');
    bn.id = 'ui-bottom';
    bn.setAttribute('aria-label', 'Main');
    bn.innerHTML = [
      ['go:start', '🏠', 'Home'], ['nav', '📚', 'Learn'], ['practise', '🎯', 'Practise'],
      ['search', '🔍', 'Search']
    ].map(([a, i, l]) => '<button type="button" data-action="' + a + '"><span class="ui-bn-ico" aria-hidden="true">' + i
      + '</span><span class="ui-bn-lbl">' + l + '</span></button>').join('');
    document.body.appendChild(bn);
  }

  function onTabChange() {
    const t = currentTab();
    const info = tabInfo(t);
    const sec = $('#ui-section-btn');
    // a navigation button (opens the list of sections), not a dropdown: grid icon, no caret
    if (sec) {
      sec.innerHTML = '<svg class="ui-sec-grid" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="6" rx="1.6"/>'
        + '<rect x="9" y="1" width="6" height="6" rx="1.6"/><rect x="1" y="9" width="6" height="6" rx="1.6"/><rect x="9" y="9" width="6" height="6" rx="1.6"/></svg>'
        + '<span class="ui-sec-emoji" aria-hidden="true">' + info.emoji + '</span><span class="ui-sec-name">' + esc(info.name) + '</span>';
      sec.title = 'All sections';
      sec.setAttribute('aria-label', 'All sections (now: ' + info.name + ')');
    }
    document.body.classList.toggle('ui-on-home', t === 'start');
    $$('#ui-bottom [data-action]').forEach(b => b.classList.toggle('active',
      (b.dataset.action === 'go:start' && t === 'start') || (b.dataset.action === 'nav' && t !== 'start')));
    if (t !== 'start') {
      ls.set(LS_LAST, t);
      const r = (ls.get(LS_RECENT, []) || []).filter(x => x !== t);
      r.unshift(t); ls.set(LS_RECENT, r.slice(0, 8));
    }
    else renderHome();
    document.title = (t === 'start' ? 'LeerVlaams' : info.name + ' · LeerVlaams');
    if (typeof updateStickyOffsets === 'function') requestAnimationFrame(updateStickyOffsets);
  }

  // ───────────────────────── 5. events ─────────────────────────
  document.addEventListener('click', e => {
    const goEl = e.target.closest('[data-go]');
    if (goEl) { e.preventDefault(); go(goEl.dataset.go); return; }
    const a = e.target.closest('[data-action]');
    if (a) {
      const act = a.dataset.action;
      if (act === 'nav') { openNav(); return; }
      if (act === 'close-nav') { closeNav(); return; }
      if (act === 'go:start') { go('start'); return; }
      if (act === 'practise') { practise(); window.scrollTo(0, 0); return; }
      if (act === 'search') {
        if (typeof toggleSearchBar === 'function') { toggleSearchBar(true); window.scrollTo(0, 0); }
        return;
      }
      if (act === 'settings') { if (typeof toggleHeaderMenu === 'function') toggleHeaderMenu('settings'); return; }
      if (act === 'close-settings') { if (typeof toggleHeaderMenu === 'function') toggleHeaderMenu(null); return; }
      if (act === 'toggle-dark') {
        setPref(document.documentElement.getAttribute('data-ui') === 'dark' ? 'light' : 'dark'); return;
      }
    }
    const pref = e.target.closest('[data-ui-pref]');
    if (pref) { setPref(pref.dataset.uiPref); return; }
    // click outside an open ⚙️ panel closes it
    const sm = $('#settings-menu');
    if (sm && sm.classList.contains('open') && !e.target.closest('#settings-menu, #settings-menu-btn, #ui-bottom')
        && typeof toggleHeaderMenu === 'function') toggleHeaderMenu(null);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeNav();
      if ($('#settings-menu.open') && typeof toggleHeaderMenu === 'function') toggleHeaderMenu(null);
    }
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName))) {
      e.preventDefault(); openNav();
    }
  });
  // keep the bottom bar's "More" in sync with the ⚙️ panel
  const syncSettings = () => {
    const open = !!$('#settings-menu.open');
    const b = $('#ui-bottom [data-action="settings"]');
    if (b) b.classList.toggle('open', open);
    document.body.classList.toggle('ui-settings-open', open);
  };

  // ───────────────────────── 6. styles ─────────────────────────
  const CSS = String.raw`
/* ── tokens ── */
:root, html[data-ui="light"] {
  color-scheme: light;
  --bg:#f6f7f9; --surface:#ffffff; --surface2:#f1f3f7; --surface3:#e9edf3;
  --text:#1d2433; --text2:#4b5566; --text3:#626b7c;
  --border:#e6e9ef; --border2:#d5dbe3;
  --pri:#2563eb; --pri-h:#1d4fd7; --pri-soft:#eaf1fe; --pri-text:#1d4ed8;
  --accent:#e2683c; --accent2:#2563eb;
  --dark:#1d2433; --dark2:#e9edf3; --dark3:#d5dbe3;
  --ok:#15803d; --neg:#dc2626; --connector:#2563eb; --comparative:#15803d; --obj-pronoun:#c2410c; --possessive:#9333ea;
  --de:#2563eb; --het:#c2410c; --on-badge:#ffffff;
  --cell-pres:#e9f2ff; --cell-pres-txt:#1d4b86; --cell-inf:#e7f6ea; --cell-inf-txt:#1f6430;
  --cell-past:#fff2e6; --cell-past-txt:#8a4310; --cell-part:#f3ebff; --cell-part-txt:#5d2c8f;
  --cell-pass:#ffedf6; --cell-pass-txt:#8a1f63; --cell-comp:#e4f6f1; --cell-comp-txt:#0e6152;
  --cell-imp:#fff7d6; --cell-imp-txt:#725600;
  --radius:12px; --radius-lg:16px;
  --shadow:0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.06);
  --shadow-lg:0 10px 30px rgba(16,24,40,.10), 0 2px 6px rgba(16,24,40,.05);
  --hover:#f5f8ff; --glass:rgba(255,255,255,.82);
  --ease:cubic-bezier(.2,.7,.2,1);
}
html[data-ui="dark"] {
  color-scheme: dark;
  --bg:#0f1420; --surface:#171d2a; --surface2:#1e2533; --surface3:#273042;
  --text:#e6e9ef; --text2:#b1bac8; --text3:#939cae;
  --border:#262e3d; --border2:#353f52;
  --pri:#6d9bff; --pri-h:#8aafff; --pri-soft:#1b2843; --pri-text:#9dbcff;
  --accent:#f08a5d; --accent2:#6d9bff;
  --dark:#e6e9ef; --dark2:#1e2533; --dark3:#353f52;
  --ok:#4ade80; --neg:#f87171; --connector:#7aa7ff; --comparative:#4ade80; --obj-pronoun:#fb923c; --possessive:#c084fc;
  --de:#7aa7ff; --het:#f6a26f; --on-badge:#0f1420;
  --cell-pres:#1a2a44; --cell-pres-txt:#a9c9ff; --cell-inf:#16301f; --cell-inf-txt:#94dca5;
  --cell-past:#36261a; --cell-past-txt:#f5bb84; --cell-part:#2b2140; --cell-part-txt:#d3b1f7;
  --cell-pass:#3a1d33; --cell-pass-txt:#f3a9d8; --cell-comp:#13332e; --cell-comp-txt:#86dac7;
  --cell-imp:#362f14; --cell-imp-txt:#f0d77d;
  --shadow:0 1px 2px rgba(0,0,0,.3);
  --shadow-lg:0 12px 32px rgba(0,0,0,.45);
  --hover:#1d2638; --glass:rgba(15,20,32,.82);
}

/* ── base ── */
html { font-size: 16.5px; scroll-behavior: smooth; }
body {
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg); color: var(--text); font-size: 15px; line-height: 1.5;
  -webkit-font-smoothing: antialiased; transition: background .25s, color .25s;
}
button, input { font-family: inherit; }
::selection { background: var(--pri-soft); }
:focus-visible { outline: 2px solid var(--pri); outline-offset: 2px; border-radius: 8px; }
* { scrollbar-width: thin; scrollbar-color: var(--border2) transparent; }
body.ui-locked { overflow: hidden; }
.tab-panel { max-width: 1240px; margin: 0 auto; padding: 18px 18px 40px; }
.tab-panel.active { animation: uiIn .28s var(--ease); }
@keyframes uiIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes uiPop { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes uiSheet { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } html { scroll-behavior: auto; } }

/* ── header ── */
#app-header {
  background: var(--glass); color: var(--text);
  -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px);
  border-bottom: 1px solid var(--border); box-shadow: none;
  padding: env(safe-area-inset-top, 0px) 0 0;
}
#header-bar { max-width: 1240px; margin: 0 auto; padding: 10px 18px; gap: 8px; flex-wrap: nowrap; }
.ui-old-nav { display: none !important; }
.ui-spacer { flex: 1; }
#ui-brand {
  display: inline-flex; align-items: center; gap: 8px; border: 0; background: transparent; cursor: pointer;
  color: var(--text); font-size: 1.02rem; padding: 4px 6px 4px 2px; border-radius: 10px; white-space: nowrap;
}
#ui-brand b { color: var(--pri); font-weight: 700; }
.ui-brand-mark {
  display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 10px;
  background: linear-gradient(135deg, #ffe08a, #f6b73c); font-size: 1.1rem; box-shadow: var(--shadow);
}
#ui-section-btn {
  display: inline-flex; align-items: center; gap: 8px; min-width: 0;
  border: 1px solid var(--border); background: var(--surface2); color: var(--text);
  border-radius: 999px; padding: 6px 14px 6px 10px; cursor: pointer; font-size: .82rem; font-weight: 600;
  transition: background .15s, border-color .15s;
}
#ui-section-btn:hover { background: var(--surface3); }
/* centred in the header on every screen size (brand left, icons right) */
#header-bar { position: relative; }
#ui-section-btn {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  max-width: calc(100% - 200px); justify-content: center; padding: 6px 16px 6px 12px;
}
.ui-sec-grid { width: 14px; height: 14px; flex: none; fill: var(--text3); }
#ui-section-btn:hover .ui-sec-grid { fill: var(--pri); }
.ui-sec-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-chev { color: var(--text3); font-size: .7rem; }
.hdr-icon-btn, #ui-theme-btn {
  width: 38px; height: 38px; padding: 0; display: inline-grid; place-items: center;
  border: 0; background: transparent; color: var(--text); border-radius: 10px; font-size: 1.02rem;
  transition: background .15s;
}
.hdr-icon-btn:hover { background: var(--surface2); }
.hdr-icon-btn.open { background: var(--pri-soft); border-color: transparent; }
.hdr-menu-wrap { gap: 0; }

/* ── search ── */
#search-wrap { max-width: 1240px; margin: 0 auto; padding: 0 18px 12px; }
#global-search {
  background: var(--surface); color: var(--text); border: 1px solid var(--border2);
  border-radius: 12px; padding: 11px 14px 11px 38px; font-size: .9rem; box-shadow: var(--shadow);
}
#global-search::placeholder { color: var(--text3); }
#global-search:focus { border-color: var(--pri); box-shadow: 0 0 0 4px var(--pri-soft); }
#search-icon { left: 32px; top: calc(50% - 6px); }
#search-results { left: 18px; right: 18px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); }
.search-result-item { border-bottom-color: var(--border); }
.search-result-item:hover { background: var(--hover); }
.sri-nl { font-size: .86rem; } .sri-en { font-size: .78rem; } .sri-meta { font-size: .66rem; }

/* ── settings panel ── */
.hdr-menu {
  background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-lg);
  border-radius: var(--radius-lg); padding: 14px; gap: 8px;
}
#settings-menu { left: auto; right: max(18px, calc((100vw - 1240px) / 2 + 18px)); width: 360px; max-height: 80vh; }
#settings-menu.open { display: flex; flex-wrap: wrap; align-items: center; animation: uiPop .2s var(--ease); }
.ui-set-head { width: 100%; display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: .95rem; margin-bottom: 2px; }
.ui-set-row { display: contents; }
.ctrl-label { width: 100%; color: var(--text3); font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; margin-top: 4px; }
.ctrl-btn {
  border: 1px solid var(--border2); color: var(--text2); background: var(--surface);
  border-radius: 999px; padding: 7px 14px; font-size: .8rem;
}
.ctrl-btn:hover { background: var(--surface2); }
.ctrl-btn.active { background: var(--pri-soft); color: var(--pri-text); border-color: transparent; font-weight: 600; }
.ctrl-sep { width: 100%; height: 1px; background: var(--border); margin: 4px 0; }

/* ── generic buttons & chips ── */
.ui-btn {
  display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--border2); background: var(--surface);
  color: var(--text); border-radius: 12px; padding: 10px 16px; font-size: .88rem; font-weight: 600; cursor: pointer;
  transition: transform .12s, background .15s, box-shadow .15s;
}
.ui-btn:hover { background: var(--surface2); }
.ui-btn:active { transform: scale(.97); }
.ui-btn-pri { background: var(--pri); border-color: var(--pri); color: #fff; box-shadow: 0 4px 14px rgba(37,99,235,.25); }
.ui-btn-pri:hover { background: var(--pri-h); }
html[data-ui="dark"] .ui-btn-pri { color: #0f1420; }
.ui-icon-btn { border: 0; background: var(--surface2); color: var(--text2); width: 34px; height: 34px; border-radius: 10px; cursor: pointer; flex-shrink: 0; }
.ui-icon-btn:hover { background: var(--surface3); }
.ui-input {
  width: 100%; border: 1px solid var(--border2); background: var(--surface); color: var(--text);
  border-radius: 12px; padding: 10px 14px; font-size: .92rem; outline: none;
}
.ui-input:focus { border-color: var(--pri); box-shadow: 0 0 0 4px var(--pri-soft); }

.view-toggle {
  display: inline-flex; gap: 2px; padding: 3px; background: var(--surface2); border: 1px solid var(--border);
  border-radius: 12px; margin-bottom: 12px; flex-wrap: nowrap; max-width: 100%; overflow-x: auto;
}
.view-btn {
  border: 0; background: transparent; color: var(--text2); border-radius: 9px; padding: 7px 14px;
  font-size: .82rem; font-weight: 600; transition: background .15s, color .15s, box-shadow .15s;
}
.view-btn:hover { color: var(--text); }
.view-btn.active { background: var(--surface); color: var(--text); box-shadow: var(--shadow); border: 0; }
.modal-actions .view-btn, .collect-add-row .view-btn { background: var(--pri); color: #fff; padding: 9px 16px; }
html[data-ui="dark"] .modal-actions .view-btn, html[data-ui="dark"] .collect-add-row .view-btn { color: #0f1420; }

.cat-picker { gap: 6px; }
.cat-btn {
  border: 1px solid var(--border2); background: var(--surface); color: var(--text2);
  border-radius: 999px; padding: 6px 13px; font-size: .8rem; font-weight: 500; transition: all .15s;
}
.cat-btn:hover { border-color: var(--pri); color: var(--text); }
.cat-btn.sel { background: var(--pri-soft); color: var(--pri-text); border-color: color-mix(in srgb, var(--pri) 35%, transparent); font-weight: 600; }
.cat-action-btn {
  border: 1px solid var(--border2); background: var(--surface); color: var(--text2);
  border-radius: 999px; padding: 6px 13px; font-size: .78rem; transition: all .15s;
}
.cat-action-btn:hover { background: var(--surface2); color: var(--text); border-color: var(--border2); }

/* verbs group bar / compact practice bar */
.vp-groupbar, .fp-bar {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg);
  padding: 12px 14px; margin: 0 0 14px; box-shadow: var(--shadow);
}
.vp-groupbar { display: flex; flex-direction: column; gap: 10px; }
.vp-groupbar .vp-row { margin: 0; gap: 8px; }
.vp-groupbar .vp-groups { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; background: var(--surface2); border-radius: 12px; border: 1px solid var(--border); }
.vp-groupbar .vp-groups .view-btn { padding: 6px 12px; }
.vp-grow { flex: 1 1 0; }
.vp-groupbar .vp-chips { margin: 0; }
.vp-lbl, .fp-lbl { font-size: .74rem; color: var(--text3); font-weight: 600; min-width: 64px; }
.vp-search { flex: 0 1 300px; border-radius: 12px; border: 1px solid var(--border2); padding: 8px 12px; font-size: .84rem; background: var(--surface); color: var(--text); }
.vp-search:focus { outline: none; border-color: var(--pri); box-shadow: 0 0 0 4px var(--pri-soft); }
.vp-count { font-size: .76rem; color: var(--text3); white-space: nowrap; min-width: 70px; }
.vp-groupbar .vp-chips-row .cat-action-btn { border: 0; background: transparent; color: var(--pri-text); padding: 6px 8px; font-weight: 600; }
.vp-groupbar .vp-chips-row .cat-action-btn:hover { text-decoration: underline; }
.vp-groupbar .vp-chips-row .vp-practise { margin-left: auto; border: 1px solid var(--border2); color: var(--text); padding: 6px 13px; }
/* FormPractice bar: one card, three tidy rows */
.fp-bar { gap: 10px; }
.fp-bar .fp-line { gap: 8px; }
.fp-seg { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; background: var(--surface2); border-radius: 12px; border: 1px solid var(--border); }
.fp-seg-btn { border: 0; background: transparent; color: var(--text2); font-size: .82rem; font-weight: 600; padding: 6px 12px; border-radius: 9px; transition: background .15s, color .15s; }
.fp-seg-btn:hover { color: var(--text); }
.fp-seg-btn.on { background: var(--surface); color: var(--text); box-shadow: var(--shadow); }
html[data-ui="dark"] .fp-seg-btn.on { background: var(--hover); }
.fp-colbtn.on { color: var(--pri-text); }
.fp-cols { padding: 10px 0 0 72px; border-top: 1px dashed var(--border); }
.fp-cols .fp-chip.cat-btn { padding: 4px 11px; font-size: .76rem; }
.fp-tools { padding-left: 72px; }
.fp-root .fp-tool { padding: 5px 12px; font-size: .76rem; }
.fp-root .fp-tool.on { background: var(--pri); color: #fff; border-color: var(--pri); }
html[data-ui="dark"] .fp-root .fp-tool.on { color: #0f1420; }
.fp-hint { font-size: .72rem; color: var(--text3); margin-left: auto; }
.fp-table td.fp-head { min-width: 176px; }
.fp-head .vp-lvl, .fp-head .aux-badge, .fp-head [class*="aux"] { white-space: nowrap; }

/* sticky controls (verbs) */
.sticky-controls {
  background: var(--glass); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  padding: 10px 18px 2px; max-width: none;
}
.sticky-controls .view-toggle { margin-bottom: 8px; }
@media (min-width: 1276px) { .sticky-controls { padding-left: calc((100vw - 1240px) / 2 + 18px); } }

/* ── story intro & section headers ── */
.story-intro {
  background: linear-gradient(135deg, var(--pri-soft), var(--surface)); color: var(--text);
  border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 16px 18px; box-shadow: var(--shadow);
}
.story-intro-title { color: var(--text); font-size: .95rem; }
.story-intro-toggle { color: var(--text3); font-size: .75rem; }
.story-intro-body { color: var(--text2); font-size: .88rem; line-height: 1.65; }
.story-char { background: var(--surface); border: 1px solid var(--border); color: var(--text2); font-size: .76rem; }
.conn-type-header {
  background: transparent; color: var(--text2); font-size: .78rem; letter-spacing: .06em; padding: 14px 2px 6px;
  border-bottom: 1px solid var(--border); border-radius: 0 !important;
}
.conn-type-header .th-note { color: var(--text3); }
.mini-note, .mini-note-en { font-size: .78rem; color: var(--text3); }
.word-order-demo { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 10px 14px; font-size: .85rem; }

/* ── cards ── */
.card-grid, .topic-grid { grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 12px; }
.vocab-card, .topic-vocab-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg);
  box-shadow: var(--shadow); padding: 16px 12px 14px;
  transition: transform .18s var(--ease), box-shadow .18s, border-color .18s;
}
.vocab-card:hover, .topic-vocab-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--pri) 30%, var(--border)); }
.card-emoji { font-size: 2.6rem; margin-bottom: 10px; }
.tvc-emoji { font-size: 2.8rem; }
.card-nl, .cover-word, .verb-nl, .conj-form, .mp-forms, .fp-table td { font-family: 'Inter', system-ui, sans-serif; }
.card-nl { font-size: .95rem; font-weight: 700; letter-spacing: -.005em; }
.card-en, .tvc-en { font-size: .8rem; color: var(--text2); }
.tvc-nl { font-size: .95rem; }
.mp-forms { font-size: .72rem; color: var(--text3); }
.listen-intro { font-size: .9rem; color: var(--text2); }
.listen-meta { font-size: .68rem; color: var(--text3); }

/* compact: a hidden example takes no space until it is opened */
.card-sent-wrap:has(> .cell-cover:not(.gone)) > :not(.cell-cover) { display: none; }
.card-sent-wrap > .cell-cover:not(.gone) {
  position: static; padding: 0; margin-top: 12px; background: transparent; justify-content: center;
}
.card-sent-wrap > .cell-cover .cover-word { display: none; }
.card-sent-wrap > .cell-cover::before {
  content: '💬 Example'; font-size: .76rem; font-weight: 600; color: var(--pri-text);
  background: var(--pri-soft); border-radius: 999px; padding: 5px 12px; transition: filter .15s;
}
.card-sent-wrap > .cell-cover:hover::before { filter: brightness(.96); }
.conj-cell:has(> .cell-cover:not(.gone)) > .cell-expanded { display: none; }
.card-sent-wrap > :not(.cell-cover), .cell-expanded { animation: uiPop .22s var(--ease); }

/* ── sentence card ── */
.sent-card { background: var(--surface2); border: 1px solid var(--border); border-left: 3px solid var(--pri); border-radius: 12px; padding: 12px 14px; }
.sent-nl { font-size: .92rem; color: var(--text); }
.translate-btn { border: 1px solid var(--border2); background: var(--surface); color: var(--pri-text); border-radius: 10px; font-size: .8rem; }
.translate-btn:hover { background: var(--pri-soft); color: var(--pri-text); border-color: transparent; }
.sent-btn { border: 1px solid var(--border2); background: var(--surface); color: var(--text2); border-radius: 999px; font-size: .74rem; padding: 4px 11px; }
.sent-btn:hover { background: var(--surface3); color: var(--text); border-color: var(--border2); }
.speak-btn { color: var(--pri); border-radius: 8px; }
.speak-btn:hover { background: var(--pri-soft); opacity: 1; }
.no-example { color: var(--text3); font-size: .76rem; }

/* ── tables ── */
.table-wrap, .fp-root .fp-wrap { border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow); max-height: 72vh; background: var(--surface); }
table { background: var(--surface); }
thead th {
  background: var(--surface2); color: var(--text2); border-right: 1px solid var(--border); border-bottom: 1px solid var(--border);
  font-size: .72rem; padding: 10px 8px; letter-spacing: .02em;
}
thead th:first-child { background: var(--surface2); color: var(--text); }
thead th.inf-col { color: var(--pri-text); }
.th-note { color: var(--text3); font-size: .62rem; }
.fp-table thead th .th-note { color: var(--text3); }
.fp-table thead th.fp-th.hid { color: var(--accent); }
tbody tr:not(.cat-row) td { border-bottom: 1px solid var(--border); border-right: 1px solid var(--border); }
tbody tr:not(.cat-row):hover, tbody tr:not(.cat-row):hover .verb-cell, tbody tr:not(.cat-row):hover .cell-cover { background: var(--hover); }
.verb-cell { background: var(--surface); padding: 10px 12px; }
.verb-emoji { font-size: 1.35rem; float: left; margin: 2px 9px 0 0; }
.verb-en { font-size: .84rem; }
.verb-nl { font-size: .76rem; color: var(--text2); font-weight: 600; }
.conj-cell { vertical-align: middle; padding: 8px 6px; }
.conj-form { font-size: .86rem; font-weight: 600; border-radius: 7px; padding: 3px 8px; }
.cell-cover { background: var(--surface); align-items: center; padding: 0; border-radius: 0; }
.cell-cover .conj-form { font-size: .86rem; font-weight: 600; }
.na, .conj-cell.na .conj-form { color: var(--text3); background: transparent; }
.cat-row td { background: var(--pri-soft); color: var(--pri-text); }
.cat-row-story-nl { color: var(--text); }
.cat-row-story-en { color: var(--text2); }
.cat-hdr { background: var(--pri-soft); color: var(--pri-text); border-radius: 12px; padding: 10px 14px; margin: 10px 0 4px; }
.cat-hdr-story-nl { color: var(--text); } .cat-hdr-story-en { color: var(--text2); }
.cat-toggle-strip, .cat-toggle-btn { background: var(--pri); }
html[data-ui="dark"] .cat-toggle-strip, html[data-ui="dark"] .cat-toggle-btn { color: #0f1420; }
.legend, .hl-legend { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text2); font-size: .74rem; margin-top: 10px; }
.aux-h { background: #fff0e0; color: #9a4b00; } .aux-z { background: #e1efff; color: #0b5486; }
html[data-ui="dark"] .aux-h { background: #3b2714; color: #f6bf86; }
html[data-ui="dark"] .aux-z { background: #16304a; color: #9fd0ff; }
.related-row td { background: var(--surface2); }
.related-toggle { background: var(--surface); border-color: var(--border2); color: var(--text2); }
.related-toggle:hover { background: var(--pri-soft); color: var(--pri-text); border-color: transparent; }
.num-fraction-row td { background: var(--cell-part); }

/* FormPractice (compact) */
.fp-table td { color: var(--text); border-color: var(--border); font-size: .84rem; }
.fp-table td.fp-head { background: var(--surface); box-shadow: 1px 0 0 var(--border2); }
.fp-sub { color: var(--text2); }
.fp-cell:hover { background: var(--hover); }
.fp-cell.fp-na { background: var(--surface2); color: var(--text3); }
.fp-cell.fp-cov { background: var(--surface2); color: var(--text3); }
.fp-cell.fp-rev { background: var(--cell-imp); }
.fp-cell.fp-ok { background: var(--cell-inf); color: var(--cell-inf-txt); }
.fp-cell.fp-bad { background: #fee2e2; color: #7f1d1d; }
html[data-ui="dark"] .fp-cell.fp-bad { background: #3b1717; color: #fca5a5; }
.fp-group td { background: var(--surface2); color: var(--text2); }
.fp-group td .th-note { color: var(--text3); }
.fp-detail-row td { background: var(--surface2); border-bottom-color: var(--pri); }
.fp-chk button { background: var(--surface); border-color: var(--border2); }
.fp-count { background: var(--cell-comp); color: var(--cell-comp-txt); }
html[data-ui="dark"] .vp-lvl { filter: saturate(.8) brightness(.8); }

/* ── dialogue, exercises, modals ── */
.dialogue-line { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; }
.dialogue-line:hover { background: var(--hover); border-color: color-mix(in srgb, var(--pri) 30%, var(--border)); }
.dialogue-line.open { border-color: var(--pri); }
.dl-nl { font-size: .9rem; } .dl-en { font-size: .8rem; } .dl-name { font-size: .7rem; color: var(--text3); }
.exercise-view .sent-card { background: var(--surface); box-shadow: var(--shadow); border-radius: var(--radius-lg); }
.exercise-input { background: var(--surface); color: var(--text); border: 1px solid var(--border2); }
.exercise-input:focus { outline: none; border-color: var(--pri); box-shadow: 0 0 0 4px var(--pri-soft); }
.exercise-view .cat-action-btn { background: var(--pri); border-color: var(--pri); border-radius: 12px; }
html[data-ui="dark"] .exercise-view .cat-action-btn { color: #0f1420; }
.exercise-score { color: var(--text2); }
.exercise-feedback.ok { color: var(--ok); }
.modal-overlay { background: rgba(15,20,32,.45); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
.modal-overlay.open .modal-panel { animation: uiPop .22s var(--ease); }
.modal-panel { background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: 18px; padding: 20px; }
.modal-title { font-size: 1.02rem; }
.names-row input, .collect-add-row input { background: var(--surface); color: var(--text); border: 1px solid var(--border2); border-radius: 10px; padding: 8px 10px; }
.voice-info-p { font-size: .84rem; color: var(--text2); }

/* ── contrast fixes (audited: text ≥ 4.5:1) ── */
.mp-art.de { background: var(--de); color: var(--on-badge); }
.mp-art.het { background: var(--het); color: var(--on-badge); }
.fp-cell.fp-plain[data-v="de"], .fp-cell.fp-ok[data-v="de"] { color: var(--de); }
.fp-cell.fp-plain[data-v="het"], .fp-cell.fp-ok[data-v="het"] { color: var(--het); }
.wo-verb { color: var(--het); } .wo-conn { color: var(--de); }
.vp-sec-n { opacity: 1; color: var(--text2); }
.story-intro-body p[style] { opacity: 1 !important; }
.word-order-demo span[style] { opacity: 1 !important; color: var(--text3); }
.sent-idx, .mp-idx, .dl-name, .listen-meta, .sri-meta, .ui-tile-meta, .vp-count, .vp-lbl, .fp-lbl, .fp-hint, .ctrl-label, .story-intro-toggle { color: var(--text3); }

/* ── home ── */
.ui-hero {
  display: grid; gap: 16px; padding: 26px 24px; margin: 4px 0 8px; border-radius: 22px;
  background: radial-gradient(1200px 300px at 0% 0%, var(--pri-soft), transparent 60%), var(--surface);
  border: 1px solid var(--border); box-shadow: var(--shadow);
}
.ui-hero-hi { font-size: 1.75rem; font-weight: 700; letter-spacing: -.02em; line-height: 1.2; }
.ui-hero-sub { color: var(--text2); font-size: .98rem; margin-top: 6px; max-width: 60ch; }
.ui-hero-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.ui-stats { display: flex; flex-wrap: wrap; gap: 10px; }
.ui-stat { background: var(--surface2); border-radius: 12px; padding: 8px 14px; display: flex; align-items: baseline; gap: 6px; }
.ui-stat b { font-size: 1.05rem; } .ui-stat span { color: var(--text2); font-size: .8rem; }
.ui-h2 { font-size: 1.05rem; font-weight: 700; margin: 26px 2px 12px; letter-spacing: -.01em; }
.ui-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px; }
.ui-tiles-topics { grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); }
.ui-tile {
  display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer; color: var(--text);
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 14px;
  box-shadow: var(--shadow); transition: transform .18s var(--ease), box-shadow .18s, border-color .18s;
}
.ui-tile:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--pri) 30%, var(--border)); }
.ui-tile:active { transform: scale(.98); }
.ui-tile-emoji { flex-shrink: 0; width: 46px; height: 46px; display: grid; place-items: center; font-size: 1.6rem; border-radius: 14px; background: var(--surface2); }
.ui-tile-text { display: flex; flex-direction: column; min-width: 0; }
.ui-tile-name { font-weight: 700; font-size: .95rem; }
.ui-tile-desc { color: var(--text2); font-size: .8rem; margin-top: 1px; }
.ui-tile-meta { color: var(--text3); font-size: .74rem; margin-top: 2px; }
.ui-tile.is-current { border-color: var(--pri); box-shadow: 0 0 0 3px var(--pri-soft); }

/* ── navigator sheet ── */
.ui-sheet-overlay {
  position: fixed; inset: 0; z-index: 600; display: none; align-items: flex-start; justify-content: center;
  background: rgba(15,20,32,.4); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); padding: 8vh 16px 16px;
}
.ui-sheet-overlay.open { display: flex; }
.ui-sheet {
  width: 100%; max-width: 760px; max-height: 84vh; display: flex; flex-direction: column;
  background: var(--surface); border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow-lg);
  animation: uiPop .22s var(--ease); overflow: hidden;
}
.ui-sheet-head { display: flex; gap: 10px; align-items: center; padding: 14px; border-bottom: 1px solid var(--border); }
.ui-sheet-body { overflow-y: auto; padding: 8px 14px 18px; overscroll-behavior: contain; }
.ui-nav-title { font-size: .72rem; text-transform: uppercase; letter-spacing: .06em; color: var(--text3); font-weight: 700; margin: 14px 2px 8px; }
.ui-tiles-sm { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; }
.ui-tile-sm { padding: 9px 10px; box-shadow: none; gap: 10px; }
.ui-tile-sm .ui-tile-emoji { width: 36px; height: 36px; font-size: 1.25rem; border-radius: 10px; }
.ui-tile-sm .ui-tile-name { font-size: .88rem; }
.ui-nav-home { margin-top: 10px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); border-radius: 12px; padding: 9px 14px; font-weight: 600; cursor: pointer; }
.ui-nav-home.is-current { border-color: var(--pri); }
.ui-empty { color: var(--text3); padding: 20px; text-align: center; }

/* ── bottom bar (phones) ── */
#ui-bottom { display: none; }
@media (max-width: 720px) {
  html { font-size: 16px; }
  .tab-panel { padding: 14px 12px calc(84px + env(safe-area-inset-bottom, 0px)); }
  #header-bar { padding: 8px 12px; }
  .ui-brand-name { display: none; }
  #search-toggle-btn, #ui-theme-btn, #settings-menu-btn { display: none; }
  #ui-section-btn { max-width: calc(100% - 120px); }
  #search-wrap { padding: 0 12px 10px; }
  #search-icon { left: 26px; }
  #search-results { left: 12px; right: 12px; }
  #ui-bottom {
    display: flex; position: fixed; left: 0; right: 0; bottom: 0; z-index: 320;
    background: var(--glass); -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px);
    border-top: 1px solid var(--border); padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
  }
  #ui-bottom button {
    flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; border: 0; background: transparent;
    color: var(--text3); font-size: .66rem; font-weight: 600; padding: 4px 0; border-radius: 12px; cursor: pointer;
  }
  .ui-bn-ico { font-size: 1.25rem; line-height: 1.2; filter: grayscale(.6); opacity: .8; transition: filter .15s, opacity .15s, transform .15s; }
  #ui-bottom button.active, #ui-bottom button.open { color: var(--pri-text); }
  #ui-bottom button.active .ui-bn-ico, #ui-bottom button.open .ui-bn-ico { filter: none; opacity: 1; transform: translateY(-1px); }
  #settings-menu {
    top: auto !important; bottom: 0; left: 0; right: 0; width: auto; max-height: 75vh;
    border-radius: 20px 20px 0 0; padding: 16px 16px calc(84px + env(safe-area-inset-bottom, 0px));
  }
  #settings-menu.open { animation: uiSheet .25s var(--ease); }
  body.ui-settings-open::after { content: ''; position: fixed; inset: 0; background: rgba(15,20,32,.35); z-index: 340; }
  .ui-sheet-overlay { padding: 0; align-items: flex-end; }
  .ui-sheet { max-width: none; max-height: 88vh; border-radius: 20px 20px 0 0; animation: uiSheet .25s var(--ease); padding-bottom: env(safe-area-inset-bottom, 0px); }
  .ui-hero { padding: 20px 16px; border-radius: 18px; }
  .ui-hero-hi { font-size: 1.45rem; }
  .ui-tiles { grid-template-columns: 1fr 1fr; gap: 10px; }
  .ui-tile { flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px; }
  .ui-tile-desc { display: none; }
  .ui-tiles-sm { grid-template-columns: 1fr 1fr; }
  .ui-tile-sm { flex-direction: row; align-items: center; }
  /* chip rows scroll sideways instead of wrapping into tall stacks */
  .cat-picker, .fp-line.fp-cols, .fp-line.fp-tools { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; max-width: 100%; }
  .cat-picker::-webkit-scrollbar, .vp-groupbar .vp-groups::-webkit-scrollbar, .fp-line::-webkit-scrollbar { display: none; }
  .vp-groupbar .vp-row, .fp-line.fp-main { flex-wrap: wrap; }
  .vp-groupbar .vp-chips-row { flex-wrap: nowrap; }
  .vp-chips { flex: 1 1 auto; min-width: 0; }
  .vp-lbl, .fp-lbl { min-width: 0; }
  .vp-grow { display: none; }
  .vp-search { flex: 1 1 200px; }
  .fp-cols, .fp-tools { padding-left: 0; }
  .fp-table td.fp-head { min-width: 148px; }
  .fp-seg-btn { padding: 6px 10px; }
  .vp-groupbar, .fp-bar { padding: 10px 12px; }
  .card-grid, .topic-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .sticky-controls { padding: 8px 12px 2px; }
}
`;
  function injectCss() {
    let st = $('#ui-shell-style');
    if (!st) { st = document.createElement('style'); st.id = 'ui-shell-style'; st.textContent = CSS; }
    document.head.appendChild(st); // (re)append → always last in the cascade
  }

  // ───────────────────────── 7. init ─────────────────────────
  injectCss();
  // Other modules inject their CSS lazily (FormPractice only when Compact view first opens), which
  // would put it after ours and undo the dark-mode overrides, so keep ours last whenever a style is added.
  if (window.MutationObserver) {
    new MutationObserver(muts => {
      const st = $('#ui-shell-style');
      if (st && st !== document.head.lastElementChild && muts.some(m => [...m.addedNodes].some(n => n !== st && /^(STYLE|LINK)$/.test(n.nodeName))))
        document.head.appendChild(st);
    }).observe(document.head, { childList: true });
  }
  try { buildShell(); addHomeTab(); } catch (e) { console.error('ui-shell', e); }
  document.addEventListener('click', e => {
    if (e.target.closest('.tab-btn')) setTimeout(onTabChange, 0);
    setTimeout(syncSettings, 0);
  }, true);
  function init() {
    injectCss();
    applyAppearance();
    onTabChange();
    if (typeof updateStickyOffsets === 'function') updateStickyOffsets();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(init, 30));
  else setTimeout(init, 30);
  window.addEventListener('load', () => { init(); setTimeout(init, 300); });
  window.UiShell = { go, openNav, closeNav, setPref, practise, renderHome, catalogue };
})();
