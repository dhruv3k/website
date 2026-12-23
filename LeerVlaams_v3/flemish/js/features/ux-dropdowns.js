// ux-dropdowns.js: the top panels become dropdowns (all screen sizes), and on phones the fixed
// header slides away while scrolling down.
// - Verbs: "Group by" → <select>, "Show" chips → a multi-select dropdown; search and Practise stay.
// - "Arrange by" (mini-sort) → <select>; each filter row (e.g. Plural) → a multi-select dropdown.
// The original buttons stay in the page (hidden) and are clicked by the dropdowns, so verbs-plus /
// mini-sort keep all logic, persistence and re-rendering. The exercise picker (ex-types.js) is a
// <select> of its own.
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  let openKey = null;   // which multi dropdown is open (survives a re-render of its panel)
  let syncing = false;  // true while a dropdown clicks one of the hidden original buttons
  const press = b => { if (!b) return; syncing = true; try { b.click(); } finally { syncing = false; } };

  // ───────── generic multi-select dropdown ─────────
  // items: [{v, label, n, sel}], actions: [{a, label}]; onPick(v) / onAction(a)
  function multiHtml(key, label, items, actions) {
    const sel = items.filter(i => i.sel);
    const sum = !sel.length ? (actions.length ? 'none' : 'All') : sel.length > 2 ? sel.slice(0, 2).map(i => i.label).join(', ') + ' +' + (sel.length - 2) : sel.map(i => i.label).join(', ');
    return '<div class="dd-multi' + (openKey === key ? ' open' : '') + '" data-ddkey="' + esc(key) + '">' +
      '<button type="button" class="dd-btn" aria-haspopup="true" aria-expanded="' + (openKey === key) + '"><span class="dd-k">' + esc(label) +
      '</span><span class="dd-v">' + esc(sum) + '</span><i>▾</i></button>' +
      '<div class="dd-menu" role="menu">' +
      (actions.length ? '<div class="dd-acts">' + actions.map(a => '<button type="button" class="dd-act" data-dda="' + esc(a.a) + '">' + esc(a.label) + '</button>').join('') + '</div>' : '') +
      items.map(i => '<button type="button" class="dd-item' + (i.sel ? ' sel' : '') + '" role="menuitemcheckbox" aria-checked="' + !!i.sel + '" data-ddv="' + esc(i.v) + '">' +
        '<span class="dd-check">' + (i.sel ? '✓' : '') + '</span><span class="dd-l">' + esc(i.label) + '</span>' + (i.n != null ? '<span class="dd-n">' + i.n + '</span>' : '') + '</button>').join('') +
      '</div></div>';
  }

  // ───────── Arrange by (mini-sort) ─────────
  function doMini(bar) {
    if (bar.querySelector(':scope > .dd-row')) return;
    const tabBtn = bar.querySelector('.ms-btn');
    if (!tabBtn) return;
    const tab = tabBtn.getAttribute('data-ms-tab');
    let html = '<label class="dd-field"><span class="dd-k">Arrange by</span><select class="dd-select" data-ddms="' + esc(tab) + '">' +
      [...bar.querySelectorAll('.ms-btn')].map(b => '<option value="' + esc(b.getAttribute('data-ms')) + '"' + (b.classList.contains('on') ? ' selected' : '') + '>' + esc(txt(b)) + '</option>').join('') +
      '</select></label>';
    bar.querySelectorAll('.ms-frow').forEach(r => {
      const chips = [...r.querySelectorAll('.ms-fchip')];
      const k = chips[0] && chips[0].getAttribute('data-msf');
      const items = chips.filter(c => c.getAttribute('data-v')).map(c => ({
        v: c.getAttribute('data-v'), label: c.getAttribute('data-v'), n: txt(c.querySelector('.ms-n')), sel: c.classList.contains('sel') }));
      html += multiHtml('ms:' + tab + ':' + k, txt(r.querySelector('.ms-lbl')), items, [{ a: 'all', label: 'Show all' }]).replace('>none<', '>All<');
    });
    bar.insertAdjacentHTML('afterbegin', '<div class="dd-row">' + html + '</div>');
    bar.classList.add('dd-bar');
  }

  // ───────── Verbs group bar ─────────
  function doVerbs(bar) {
    const row = bar.querySelector('.vp-row');
    if (!row) return;
    let dd = bar.querySelector('.dd-vrow');
    if (!dd) {
      dd = document.createElement('div');
      dd.className = 'dd-vrow dd-row';
      row.insertBefore(dd, row.firstChild);
      bar.classList.add('dd-bar');
      // Practise / Full table buttons move up into the single row
      ['vp-practise-btn', 'vp-full-btn'].forEach(id => { const b = document.getElementById(id); if (b) row.appendChild(b); });
    }
    const groups = [...bar.querySelectorAll('#vp-groups [data-vpgroup]')];
    const chips = [...bar.querySelectorAll('#vp-chips [data-vpchip]')];
    const actions = [];
    if (bar.querySelector('#vp-chips [data-vpall]')) actions.push({ a: 'all', label: 'Select all' });
    if (bar.querySelector('#vp-chips [data-vpclear]')) actions.push({ a: 'clear', label: 'Clear' });
    const html = '<label class="dd-field"><span class="dd-k">Group by</span><select class="dd-select" data-ddvg="1">' +
      groups.map(b => '<option value="' + esc(b.dataset.vpgroup) + '"' + (b.classList.contains('active') ? ' selected' : '') + '>' + esc(txt(b)) + '</option>').join('') +
      '</select></label>' +
      multiHtml('verbs', 'Show', chips.map(c => ({ v: c.dataset.vpchip, label: txt(c), sel: c.classList.contains('sel') })), actions);
    if (dd.dataset.h !== html) { dd.dataset.h = html; dd.innerHTML = html; }   // no write when unchanged (observer loop)
  }

  function scan() {
    const vb = document.getElementById('vp-groupbar');
    if (vb) doVerbs(vb);
    document.querySelectorAll('.ms-bar').forEach(doMini);
  }
  let t = null;
  const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 20); });
  function start() { scan(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  // ───────── events ─────────
  document.addEventListener('change', e => {
    const s = e.target;
    if (!s.classList || !s.classList.contains('dd-select')) return;
    if (s.dataset.ddms) {
      press(document.querySelector('.ms-btn[data-ms-tab="' + s.dataset.ddms + '"][data-ms="' + s.value + '"]'));
    } else if (s.dataset.ddvg) {
      press(document.querySelector('#vp-groups [data-vpgroup="' + s.value + '"]'));
    }
  });
  document.addEventListener('click', e => {
    if (syncing || (e.target.closest && e.target.closest('.fp-dd'))) return;   // our own relay / form-practice's
    const m = e.target.closest && e.target.closest('.dd-multi');
    if (!m) {
      if (openKey && !(e.target.closest && e.target.closest('.dd-menu'))) {
        openKey = null; document.querySelectorAll('.dd-multi.open').forEach(x => { x.classList.remove('open'); });
      }
      return;
    }
    const key = m.dataset.ddkey;
    if (e.target.closest('.dd-btn')) {
      const was = m.classList.contains('open');
      document.querySelectorAll('.dd-multi.open').forEach(x => x.classList.remove('open'));
      openKey = was ? null : key;
      m.classList.toggle('open', !was);
      return;
    }
    const item = e.target.closest('.dd-item'), act = e.target.closest('.dd-act');
    if (!item && !act) return;
    openKey = key;                     // keep it open through the re-render
    if (key === 'verbs') {
      const sel = item ? '#vp-chips [data-vpchip="' + CSS.escape(item.dataset.ddv) + '"]' : act.dataset.dda === 'all' ? '#vp-chips [data-vpall]' : '#vp-chips [data-vpclear]';
      press(document.querySelector(sel));
    } else {
      const [, tab, k] = key.split(':');
      const v = item ? item.dataset.ddv : '';
      press(document.querySelector('.ms-fchip[data-msf-tab="' + tab + '"][data-msf="' + k + '"][data-v="' + CSS.escape(v) + '"]'));
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openKey) { openKey = null; document.querySelectorAll('.dd-multi.open').forEach(x => x.classList.remove('open')); }
  });

  // ───────── phones: hide the fixed header while scrolling down ─────────
  const MQ = window.matchMedia('(max-width: 720px)');
  let lastY = window.scrollY, acc = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY, dy = y - lastY;
    lastY = y;
    const b = document.body;
    if (!MQ.matches || b.classList.contains('ui-settings-open') || openKey) { b.classList.remove('mb-hide-top'); return; }
    if (y < 80) { b.classList.remove('mb-hide-top'); acc = 0; return; }
    acc = (Math.sign(dy) === Math.sign(acc)) ? acc + dy : dy;
    if (acc > 24) b.classList.add('mb-hide-top');
    else if (acc < -12) b.classList.remove('mb-hide-top');
  }, { passive: true });

  // ───────── ⚙️ Settings: one compact line per setting (label · segmented toggle), tools in one row ─────────
  // The existing buttons are moved (not re-created), so every handler and .active sync keeps working.
  function compactSettings() {
    const sm = document.getElementById('settings-menu');
    if (!sm || sm.classList.contains('set-compact') || !sm.querySelector('.ui-set-head')) return false;
    const nodes = [];
    [...sm.children].forEach(n => { if (n.classList.contains('ui-set-row')) nodes.push(...n.children); else nodes.push(n); });
    const head = sm.querySelector('.ui-set-head');
    const lines = [], tools = [];
    let cur = null;
    nodes.forEach(n => {
      if (n === head) return;
      if (n.classList.contains('ctrl-label')) {
        cur = { label: n.textContent.replace(/:\s*$/, '').trim(), btns: [] };
        cur.label = cur.label.charAt(0).toUpperCase() + cur.label.slice(1).toLowerCase();
        lines.push(cur);
      } else if (n.classList.contains('ctrl-sep')) cur = null;
      else if (n.tagName === 'BUTTON' || n.classList.contains('ctrl-btn')) (cur ? cur.btns : tools).push(n);
    });
    if (!lines.length) return false;
    const frag = document.createDocumentFragment();
    frag.appendChild(head);
    lines.forEach(l => {
      const row = document.createElement('div');
      row.className = 'set-line';
      row.innerHTML = '<span class="set-k"></span><div class="set-seg" role="group"></div>';
      row.firstChild.textContent = l.label;
      row.lastChild.setAttribute('aria-label', l.label);
      l.btns.forEach(b => row.lastChild.appendChild(b));
      frag.appendChild(row);
    });
    if (tools.length) {
      const row = document.createElement('div');
      row.className = 'set-tools';
      tools.forEach(b => row.appendChild(b));
      frag.appendChild(row);
    }
    sm.innerHTML = '';
    sm.appendChild(frag);
    sm.classList.add('set-compact');
    return true;
  }
  (function trySettings(n) {
    if (compactSettings() || n > 40) return;
    setTimeout(() => trySettings(n + 1), 50);
  })(0);

  // ───────── styles (appended after ui-shell's) ─────────
  const css = `
  /* ⚙️ settings: compact card in the top-right corner (all sizes) */
  #settings-menu.set-compact { width: 344px; box-sizing: border-box; padding: 10px 12px 12px; gap: 0; }
  #settings-menu.set-compact.open { display: flex; flex-direction: column; align-items: stretch; }
  #settings-menu.set-compact .ui-set-head { font-size: .88rem; margin: 0 0 6px; }
  #settings-menu.set-compact .ui-set-head .ui-icon-btn { width: 28px; height: 28px; }
  .set-line { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 5px 0; }
  .set-k { font-size: .78rem; font-weight: 600; color: var(--text2, #5b6477); white-space: nowrap; }
  .set-seg { display: inline-flex; padding: 2px; gap: 2px; border-radius: 10px; background: var(--surface2, #eef1f5); border: 1px solid var(--border, #e3e7ee); }
  .set-seg .ctrl-btn { border: 0 !important; background: none; border-radius: 8px; padding: 4px 7px; font-size: .73rem; font-weight: 600;
    color: var(--text2, #5b6477); white-space: nowrap; margin: 0; }
  .set-seg .ctrl-btn.active { background: var(--surface, #fff); color: var(--text, #1d2433); box-shadow: 0 1px 3px rgba(0,0,0,.14); }
  html[data-ui="dark"] .set-seg .ctrl-btn.active { background: var(--hover, #2a3244); }
  .set-tools { display: flex; gap: 6px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border, #e3e7ee); }
  .set-tools .ctrl-btn { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; padding: 6px 4px; font-size: .72rem; border-radius: 9px; white-space: nowrap; margin: 0; }
  @media (max-width: 720px) {
    #settings-menu-btn { display: inline-flex !important; }
    #settings-menu.set-compact { top: calc(var(--header-h, 56px) + 4px) !important; bottom: auto !important; left: auto !important;
      right: 8px !important; width: min(344px, calc(100vw - 16px)); border-radius: 14px; padding: 10px 12px 12px;
      max-height: calc(100vh - var(--header-h, 56px) - 96px); overflow: auto; }
    #settings-menu.set-compact.open { animation: uiPop .18s ease; }
    body.ui-settings-open::after { background: transparent; }
  }
  .dd-bar > :not(.dd-row) { display: none !important; }
  .ms-bar.dd-bar { padding: 0; border: 0; background: none; box-shadow: none; margin: 0 0 12px; display: block; }
  #vp-groupbar.dd-bar { padding: 8px 10px; }
  #vp-groupbar.dd-bar > .vp-row { display: flex !important; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; }
  #vp-groupbar.dd-bar > .vp-chips-row, #vp-groupbar.dd-bar .vp-lbl, #vp-groupbar.dd-bar #vp-groups, #vp-groupbar.dd-bar .vp-grow { display: none !important; }
  #vp-groupbar.dd-bar .vp-search { flex: 1 1 180px; min-width: 0; max-width: none; }
  .fp-bar.fp-dd-bar { display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 8px; }
  .fp-bar.fp-dd-bar > .fp-line { display: contents; }
  .fp-dd-bar .fp-hint { flex: 1 1 200px; text-align: right; }
  .fp-dd .dd-menu { z-index: 60; }
  .dd-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .dd-field { display: inline-flex; align-items: center; gap: 0; position: relative; }
  .dd-k { font-size: .7rem; font-weight: 600; color: var(--text2, #5b6477); margin-right: 6px; white-space: nowrap; }
  .dd-select, .dd-btn { font: 600 .82rem Inter, system-ui, sans-serif; color: var(--text, #1d2433); background: var(--surface, #fff);
    border: 1.5px solid var(--border2, #d5dbe5); border-radius: 10px; padding: 6px 28px 6px 10px; cursor: pointer; min-height: 34px; }
  .dd-select { appearance: none; -webkit-appearance: none;
    background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%);
    background-position: calc(100% - 14px) 52%, calc(100% - 9px) 52%; background-size: 5px 5px; background-repeat: no-repeat; }
  .dd-select:focus-visible, .dd-btn:focus-visible { outline: 2px solid var(--accent, #4f7cff); outline-offset: 1px; }
  .dd-multi { position: relative; }
  .dd-btn { display: inline-flex; align-items: center; gap: 6px; padding-right: 10px; max-width: 70vw; }
  .dd-btn .dd-k { margin: 0; }
  .dd-btn .dd-v { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  .dd-btn i { font-style: normal; font-size: .7rem; color: var(--text2, #5b6477); }
  .dd-menu { display: none; position: absolute; z-index: 400; top: calc(100% + 4px); left: 0; min-width: 220px; max-width: min(320px, 92vw);
    max-height: min(60vh, 420px); overflow: auto; background: var(--surface, #fff); border: 1px solid var(--border2, #d5dbe5);
    border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.18); padding: 6px; }
  .dd-multi.open .dd-menu { display: block; }
  .dd-acts { display: flex; gap: 6px; padding: 2px 2px 6px; border-bottom: 1px solid var(--border, #e3e7ee); margin-bottom: 4px; }
  .dd-act { border: 0; background: none; color: var(--accent, #4f7cff); font: 600 .78rem Inter, system-ui, sans-serif; cursor: pointer; padding: 4px 6px; }
  .dd-item { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; border: 0; background: none; color: var(--text, #1d2433);
    font: 500 .84rem Inter, system-ui, sans-serif; padding: 7px 8px; border-radius: 8px; cursor: pointer; }
  .dd-item:hover { background: var(--surface2, #eef1f5); }
  .dd-check { width: 16px; height: 16px; flex: none; border: 1.5px solid var(--border2, #c0c8d4); border-radius: 4px; display: inline-flex;
    align-items: center; justify-content: center; font-size: .7rem; color: #fff; }
  .dd-item.sel .dd-check { background: var(--accent, #4f7cff); border-color: var(--accent, #4f7cff); }
  .dd-l { flex: 1; min-width: 0; }
  .dd-n { color: var(--text2, #5b6477); font-size: .74rem; }
  @media (max-width: 720px) {
    .dd-k { display: none; }
    .dd-btn .dd-k { display: inline; }
    #vp-groupbar.dd-bar .vp-search { flex-basis: 100%; order: 9; }
    #vp-groupbar.dd-bar .vp-count { display: none; }
    #app-header, .sticky-controls { transition: transform .22s ease; }
    body.mb-hide-top #app-header { transform: translateY(-100%); }
    body.mb-hide-top .sticky-controls { transform: translateY(calc(-100% - var(--header-h, 56px))); }
  }`;
  function addCss() {
    let st = document.getElementById('ux-dd-style');
    if (!st) { st = document.createElement('style'); st.id = 'ux-dd-style'; st.textContent = css; }
    document.head.appendChild(st);
  }
  addCss();
  window.addEventListener('load', addCss);
  window.UxDropdowns = { scan };
})();
