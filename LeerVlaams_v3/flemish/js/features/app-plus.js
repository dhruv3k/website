// app-plus.js (UI-C): loads FIRST among the feature modules.
//  A. View switch  (APP.viewMode 'full'|'compact', body.compact, localStorage 'leervlaams_view',
//                   event 'app:viewmodechange', buttons injected into #settings-menu)
//  E. ExHistory    (⬅ Previous | Next ➡ | ⏭ New question + "3 / 7" for the Verbs and mini exercises)
//  F. Tab persistence (#hash + localStorage 'leervlaams_tab' / 'leervlaams_subview', restored on load)
(function () {
  'use strict';

  // ───────────────────────── A. VIEW MODE ─────────────────────────
  const DEFAULT_VIEW_MODE = 'full';
  const VIEW_MODES = ['full', 'compact'];
  window.DEFAULT_VIEW_MODE = DEFAULT_VIEW_MODE;

  function validMode(m) { return VIEW_MODES.indexOf(m) >= 0 ? m : DEFAULT_VIEW_MODE; }

  // Set synchronously so modules that load after this one see the restored mode at init.
  APP.viewMode = validMode(loadJSON('leervlaams_view', DEFAULT_VIEW_MODE));
  if (document.body) document.body.classList.toggle('compact', APP.viewMode === 'compact');

  function syncViewButtons() {
    document.querySelectorAll('[data-view-mode]').forEach(b =>
      b.classList.toggle('active', b.dataset.viewMode === APP.viewMode));
  }

  function dispatchViewMode(initial) {
    let ev;
    try { ev = new CustomEvent('app:viewmodechange', { detail: { mode: APP.viewMode, initial: !!initial } }); }
    catch (e) { ev = new Event('app:viewmodechange'); }
    document.dispatchEvent(ev);
  }

  function setViewMode(mode) {
    mode = validMode(mode);
    const changed = mode !== APP.viewMode;
    APP.viewMode = mode;
    document.body.classList.toggle('compact', mode === 'compact');
    syncViewButtons();
    saveJSON('leervlaams_view', mode);
    if (changed) dispatchViewMode(false);
  }
  window.setViewMode = setViewMode;

  function injectViewButtons() {
    const menu = document.getElementById('settings-menu');
    if (!menu || menu.querySelector('[data-view-mode]')) return;
    const frag = document.createDocumentFragment();
    const sep = document.createElement('div'); sep.className = 'ctrl-sep';
    const label = document.createElement('span'); label.className = 'ctrl-label'; label.textContent = 'View:';
    frag.appendChild(sep); frag.appendChild(label);
    [['full', '📖 Full'], ['compact', '⚡ Compact']].forEach(([m, txt]) => {
      const b = document.createElement('button');
      b.className = 'ctrl-btn'; b.dataset.viewMode = m; b.textContent = txt;
      b.addEventListener('click', () => setViewMode(m));
      frag.appendChild(b);
    });
    // Place after the Difficulty buttons (before the separator that precedes ✏️ Names).
    const diffBtns = menu.querySelectorAll('[data-diff]');
    const lastDiff = diffBtns[diffBtns.length - 1];
    if (lastDiff && lastDiff.nextSibling) menu.insertBefore(frag, lastDiff.nextSibling);
    else menu.appendChild(frag);
    syncViewButtons();
  }
  injectViewButtons();

  // ───────────────────────── E. EXERCISE HISTORY ─────────────────────────
  const MAX_HISTORY = 200;
  const ctxs = {};          // ctxKey → { items: [], pos: -1 }
  const cellToCtx = {};     // cellId → ctxKey
  let navigating = false;   // true while ExHistory itself re-renders a stored card

  function ctxOf(key) { return ctxs[key] || (ctxs[key] = { items: [], pos: -1 }); }
  function cardElOf(key) {
    return key === 'verbs' ? document.getElementById('verb-exercise-card')
      : document.getElementById('mini-exercise-card-' + key.slice(5));
  }
  function viewElOf(key) {
    return key === 'verbs' ? document.getElementById('verb-exercise-view')
      : document.getElementById('mini-exercise-' + key.slice(5));
  }
  function currentItem(key) { const c = ctxs[key]; return c && c.pos >= 0 ? c.items[c.pos] : null; }

  // Read the user's state of the card currently on screen into its history item.
  function saveState(key) {
    const it = currentItem(key);
    if (!it) return;
    const input = document.getElementById(it.cellId + '_input');
    const fb = document.getElementById(it.cellId + '_feedback');
    const post = document.getElementById(it.cellId + '_post');
    if (input) it.input = input.value;
    if (fb) { it.fbText = fb.textContent; it.fbClass = fb.className; }
    if (post) it.post = post.classList.contains('show');
  }

  function restoreState(it) {
    const input = document.getElementById(it.cellId + '_input');
    const fb = document.getElementById(it.cellId + '_feedback');
    const post = document.getElementById(it.cellId + '_post');
    if (input) input.value = it.input || '';
    if (fb) { fb.textContent = it.fbText || ''; if (it.fbClass) fb.className = it.fbClass; }
    if (post) post.classList.toggle('show', !!it.post);
  }

  function record(key, ex, cellId) {
    const cardEl = cardElOf(key);
    if (!ex || !cardEl) { updateNav(key); return; }
    const c = ctxOf(key);
    c.items.push({ ex, html: cardEl.innerHTML, cellId, updater: activeExerciseUpdater, input: '', fbText: '', fbClass: '',
      post: false, answered: false, correct: null, revealed: false });
    if (c.items.length > MAX_HISTORY) c.items.splice(0, c.items.length - MAX_HISTORY);
    c.pos = c.items.length - 1;
    cellToCtx[cellId] = key;
    updateNav(key);
  }

  function setCurrentExercise(key, ex) {
    try {
      if (key === 'verbs') currentVerbExercise = ex;                       // global `let`
      else miniExerciseCurrent[key.slice(5)] = ex;                         // global const object
    } catch (e) {}
  }

  function showItem(key, idx) {
    const c = ctxs[key];
    const cardEl = cardElOf(key);
    if (!c || !cardEl || idx < 0 || idx >= c.items.length) return;
    saveState(key);
    c.pos = idx;
    const it = c.items[idx];
    navigating = true;
    try {
      cardEl.innerHTML = it.html;
      restoreState(it);
      setCurrentExercise(key, it.ex);
    } finally { navigating = false; }
    updateNav(key);
  }

  function generateNew(key) {
    if (key === 'verbs') window.nextVerbExercise();
    else window.nextMiniExercise(key.slice(5));
  }

  function navPrev(key) { const c = ctxs[key]; if (c && c.pos > 0) showItem(key, c.pos - 1); }
  function navNext(key) {
    const c = ctxs[key];
    if (c && c.pos < c.items.length - 1) showItem(key, c.pos + 1);
    else generateNew(key);
  }
  function navNew(key) { generateNew(key); }
  window.ExHistory = { prev: navPrev, next: navNext, fresh: navNew, get: k => ctxs[k], save: saveState };

  const NAV_HTML = key => `
      <button class="cat-action-btn exh-btn" data-exnav="prev" data-exctx="${key}">⬅ Previous</button>
      <span class="exh-counter" data-exctx="${key}"></span>
      <button class="cat-action-btn exh-btn" data-exnav="next" data-exctx="${key}">Next ➡</button>
      <button class="cat-action-btn exh-btn" data-exnav="new" data-exctx="${key}" style="display:none">⏭ New question</button>`;

  // Replace the "🔄 Next question" row inside an exercise view by the history nav row.
  function patchRow(key) {
    const view = viewElOf(key);
    if (!view || view.querySelector('.exh-row')) return;
    const rows = view.querySelectorAll('.cat-actions');
    let row = null;
    rows.forEach(r => { if (!row && /Next question/.test(r.textContent)) row = r; });
    if (!row) {
      row = document.createElement('div'); row.className = 'cat-actions'; row.style.marginTop = '10px';
      view.appendChild(row);
    }
    row.classList.add('exh-row');
    row.innerHTML = NAV_HTML(key);
  }

  function updateNav(key) {
    patchRow(key);
    const view = viewElOf(key);
    if (!view) return;
    const c = ctxs[key] || { items: [], pos: -1 };
    const n = c.items.length, p = c.pos;
    const q = s => view.querySelector('.exh-row [data-exnav="' + s + '"]');
    const prev = q('prev'), nw = q('new'), counter = view.querySelector('.exh-row .exh-counter');
    if (prev) prev.disabled = p <= 0;
    if (nw) nw.style.display = (n > 0 && p < n - 1) ? '' : 'none';
    if (counter) counter.textContent = n ? (p + 1) + ' / ' + n : '';
  }

  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-exnav]');
    if (!b) return;
    const key = b.dataset.exctx, act = b.dataset.exnav;
    if (act === 'prev') navPrev(key); else if (act === 'next') navNext(key); else navNew(key);
  });

  // Wrap the exercise generators so every new exercise is recorded (and appended at the end).
  const origNextVerb = window.nextVerbExercise;
  if (typeof origNextVerb === 'function') {
    window.nextVerbExercise = function () {
      saveState('verbs');
      const r = origNextVerb.apply(this, arguments);
      let ex = null; try { ex = currentVerbExercise; } catch (e) {}
      record('verbs', ex, 'verb_ex');
      return r;
    };
  }
  const origNextMini = window.nextMiniExercise;
  if (typeof origNextMini === 'function') {
    window.nextMiniExercise = function (tab) {
      const key = 'mini:' + tab;
      saveState(key);
      const r = origNextMini.apply(this, arguments);
      let ex = null; try { ex = miniExerciseCurrent[tab]; } catch (e) {}
      record(key, ex, 'mini_ex_' + tab);
      return r;
    };
  }

  // Check: the score updater is called only on the FIRST check of each exercise
  // (re-checking an answered or historic exercise never counts again).
  const origCheck = window.checkBlankExercise;
  if (typeof origCheck === 'function') {
    window.checkBlankExercise = function (cellId, answer) {
      const key = cellToCtx[cellId];
      const it = key && currentItem(key);
      if (!it || it.cellId !== cellId) return origCheck.apply(this, arguments);
      const savedUpdater = activeExerciseUpdater;
      // Use the updater captured when this exercise was created (the global one may belong
      // to another tab's exercise view by now).
      const ownUpdater = typeof it.updater === 'function' ? it.updater : savedUpdater;
      let gotCorrect = null;
      activeExerciseUpdater = it.answered ? null : function (correct) {
        gotCorrect = correct;
        if (typeof ownUpdater === 'function') ownUpdater(correct);
      };
      let r;
      try { r = origCheck.apply(this, arguments); }
      finally { activeExerciseUpdater = savedUpdater; }
      if (!it.answered && gotCorrect !== null) { it.answered = true; it.correct = gotCorrect; }
      saveState(key);
      return r;
    };
  }
  const origReveal = window.revealBlankExercise;
  if (typeof origReveal === 'function') {
    window.revealBlankExercise = function (cellId) {
      const r = origReveal.apply(this, arguments);
      const key = cellToCtx[cellId];
      const it = key && currentItem(key);
      if (it && it.cellId === cellId) { it.revealed = true; saveState(key); }
      return r;
    };
  }

  // Mini shells are created inside renderMiniTab: patch their nav row after each render.
  const origRender = window.renderMiniTab;
  if (typeof origRender === 'function') {
    window.renderMiniTab = function (tab) {
      const r = origRender.apply(this, arguments);
      updateNav('mini:' + tab);
      return r;
    };
  }
  patchRow('verbs'); updateNav('verbs');
  if (window.MINI_TABS) Object.keys(MINI_TABS).forEach(t => updateNav('mini:' + t));

  // ───────────────────────── F. TAB + SUB-VIEW PERSISTENCE ─────────────────────────
  const DEFAULT_TAB = 'verbs';
  function tabBtn(t) {
    return /^[a-z0-9_-]+$/i.test(t || '') ? document.querySelector('.tab-btn[data-tab="' + t + '"]') : null;
  }
  function saveTab(t) {
    saveJSON('leervlaams_tab', t);
    try { history.replaceState(null, '', '#' + t); } catch (e) {}
  }
  function saveSubview(tab, view) {
    const m = loadJSON('leervlaams_subview', {}) || {};
    m[tab] = view;
    saveJSON('leervlaams_subview', m);
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { if (btn.dataset.tab) saveTab(btn.dataset.tab); });
  });

  const origSetVerbView = window.setVerbView;
  if (typeof origSetVerbView === 'function') {
    window.setVerbView = function (v) {
      if (v === 'exercises' || v === 'cards' || v === 'table') saveSubview('verbs', v);
      return origSetVerbView.apply(this, arguments);
    };
  }
  const origToggleMini = window.toggleMiniView;
  if (typeof origToggleMini === 'function') {
    window.toggleMiniView = function (tab, view) {
      if (view === 'exercises' || view === 'vocab') saveSubview(tab, view);
      return origToggleMini.apply(this, arguments);
    };
  }

  function restoreTab() {
    const hash = decodeURIComponent(location.hash.slice(1));
    let tab = tabBtn(hash) ? hash : null;
    if (!tab) { const s = loadJSON('leervlaams_tab', null); if (tabBtn(s)) tab = s; }
    if (!tab) tab = DEFAULT_TAB;
    const btn = tabBtn(tab);
    if (!btn) return;
    const active = document.querySelector('.tab-btn.active');
    const panel = document.getElementById('tab-' + tab);
    if (active !== btn || !(panel && panel.classList.contains('active'))) btn.click();
    else saveTab(tab);
    const sv = (loadJSON('leervlaams_subview', {}) || {})[tab];
    if (!sv) return;
    if (tab === 'verbs') {
      if (sv === 'cards' || sv === 'table' || sv === 'exercises') window.setVerbView(sv);
    } else if (window.MINI_TABS && MINI_TABS[tab] && (sv === 'exercises' || sv === 'vocab')) {
      window.toggleMiniView(tab, sv);
    }
  }
  window.restoreSavedTab = restoreTab;

  // Runs after every body script and every module's own DOMContentLoaded handler.
  function onReady() {
    setTimeout(() => {
      try { dispatchViewMode(true); } catch (e) { console.error(e); }
      try { restoreTab(); } catch (e) { console.error(e); }
    }, 0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();

  // ───────────────────────── styles ─────────────────────────
  const st = document.createElement('style');
  st.textContent = `
    .exh-row { align-items: center; gap: 6px; }
    .exh-row .exh-btn { font-size: .78rem; padding: 6px 12px; }
    .exh-row .exh-btn:disabled { opacity: .4; cursor: default; pointer-events: none; }
    .exh-counter { font-size: .72rem; color: var(--text2); min-width: 3.2em; text-align: center; font-variant-numeric: tabular-nums; }
  `;
  document.head.appendChild(st);
})();
