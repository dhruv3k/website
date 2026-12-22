// ─── FormPractice: shared "table + practise chosen columns" widget ───
// Contract: js/features/README.md. Used by mini-plus.js (20 mini tabs) and verbs-plus.js.
//
//   const fp = FormPractice.create({ id, container, rowHeader, columns:[{key,label,note}],
//     presets:[{label,keys}], getRows:() => [{id, head, sub, cells:{key:text}, group?}],
//     onCellTap:(rowId,colKey) => html|null, onRowTap?:(rowId) => html|null, emptyText });
//   fp.render(); fp.destroy();
//
// Additive extras (optional, safe to ignore):
//   row.group   html heading; a full-width group row is drawn whenever it changes (shuffle stays
//               inside each group)
//   onRowTap    tapping the sticky first cell opens a detail row (no call if omitted)
//   fp.state / fp.getVisibleColumns() / fp.getRows() for tests
//
// Persisted in localStorage 'leervlaams_fp_<id>': {sel, hidden, unhidden, hideAll, order}.
// Reveal / ✓ / ✗ marks live in memory per id (survive re-renders and re-creation, not reloads).
(function () {
  'use strict';

  var CHUNK = 150;
  var MEM = {}; // id -> { marks: { 'rowId\u0001col': 'rev'|'ok'|'bad' } }
  var SEP = '\u0001';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function isNA(t) {
    t = t == null ? '' : String(t).trim();
    return t === '' || t === '—' || t === '-' || t === 'null';
  }
  function load(key, fb) {
    try {
      if (typeof window.loadJSON === 'function') return window.loadJSON(key, fb);
      var r = localStorage.getItem(key); return r ? JSON.parse(r) : fb;
    } catch (e) { return fb; }
  }
  function save(key, v) {
    try {
      if (typeof window.saveJSON === 'function') return window.saveJSON(key, v);
      localStorage.setItem(key, JSON.stringify(v));
    } catch (e) {}
  }

  var CSS = [
    '.fp-root{margin:4px 0 12px}',
    '.fp-bar{display:flex;flex-direction:column;gap:6px;margin:4px 0 8px}',
    '.fp-line{display:flex;flex-wrap:wrap;gap:5px;align-items:center}',
    '.fp-lbl{font-size:.66rem;font-weight:700;color:var(--text2,#506880);margin-right:2px;white-space:nowrap}',
    '.fp-root .fp-chip.cat-btn{padding:4px 10px;margin:0}',
    '.fp-root .fp-preset.cat-action-btn{border-style:dashed}',
    '.fp-root .fp-preset.on{background:var(--accent2,#1a6ad4);color:#fff;border-color:var(--accent2,#1a6ad4);border-style:solid}',
    '.fp-root .fp-tool.on{background:var(--dark,#1a2332);color:#fff;border-color:var(--dark,#1a2332)}',
    '.fp-count{font-size:.7rem;font-weight:700;color:var(--cell-comp-txt,#0b5a4c);background:var(--cell-comp,#e3f6f1);padding:3px 10px;border-radius:12px;white-space:nowrap}',
    '.fp-hint{font-size:.6rem;color:var(--text3,#7a9cc0);margin-left:auto}',
    '.fp-seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:12px;background:var(--surface2,#f2f5f9);border:1px solid var(--border,#e2e8f0)}',
    '.fp-seg-btn{border:0;background:transparent;color:var(--text2,#506880);font:inherit;font-size:.78rem;font-weight:600;padding:6px 12px;border-radius:9px;cursor:pointer;white-space:nowrap}',
    '.fp-seg-btn:hover{color:var(--text,#1a2332)}',
    '.fp-seg-btn.on{background:var(--surface,#fff);color:var(--text,#1a2332);box-shadow:0 1px 3px rgba(0,0,0,.12)}',
    '.fp-caret{font-style:normal;display:inline-block;transition:transform .15s;font-size:.7em}',
    '.fp-colbtn.open .fp-caret{transform:rotate(180deg)}',
    '.fp-cols[hidden]{display:none}',
    '.fp-root .fp-wrap{max-height:70vh}',
    '.fp-root table.fp-table{min-width:0;width:100%}',
    '.fp-table thead th.fp-th{cursor:pointer;user-select:none;-webkit-user-select:none}',
    '.fp-table thead th.fp-th.hid{color:#ffc7a8}',
    '.fp-table thead th .th-note{color:#8aa2bd}',
    '.fp-eye{display:inline-block;margin-left:4px;font-size:.68rem;opacity:.75;font-style:normal}',
    '.fp-table td{border-bottom:1px solid var(--border,#eef0f4);border-right:1px solid var(--border,#eef0f4);padding:6px 8px;font-size:.78rem;text-align:center;font-family:"IBM Plex Mono",monospace;white-space:nowrap;color:var(--text,#1a2332);vertical-align:middle}',
    '.fp-table td.fp-head{position:sticky;left:0;z-index:5;background:var(--surface,#fff);text-align:left;font-family:Inter,sans-serif;white-space:normal;min-width:120px;max-width:46vw;font-weight:700;box-shadow:1px 0 0 var(--border2,#c0d0e0)}',
    '.fp-table td.fp-head.tap{cursor:pointer}',
    '.fp-sub{display:block;font-size:.64rem;color:var(--text2,#506880);font-weight:400;margin-top:1px}',
    '.fp-cell{cursor:pointer;transition:background .12s}',
    '.fp-cell:hover{background:#f4f8ff}',
    '.fp-cell.fp-na{color:var(--text3,#7a9cc0);background:#f5f6f8;cursor:default}',
    '.fp-cell.fp-cov{background:#eef2f8;color:var(--text3,#7a9cc0);letter-spacing:1px}',
    '.fp-cell.fp-rev{background:#fff8e1}',
    '.fp-cell.fp-ok{background:#dcfce7;color:#14532d}',
    '.fp-cell.fp-bad{background:#fee2e2;color:#7f1d1d}',
    '.fp-cell.fp-active{outline:2px solid var(--accent2,#1a6ad4);outline-offset:-2px}',
    '.fp-cell.fp-plain[data-v="de"],.fp-cell.fp-ok[data-v="de"]{color:var(--accent2,#1a6ad4);font-weight:700}',
    '.fp-cell.fp-plain[data-v="het"],.fp-cell.fp-ok[data-v="het"]{color:var(--accent,#e85d2a);font-weight:700}',
    '.fp-chk{display:inline-flex;gap:3px;margin-left:6px;vertical-align:middle}',
    '.fp-chk button{border:1px solid var(--border2,#c0d0e0);background:#fff;border-radius:6px;font-size:.72rem;line-height:1;padding:4px 7px;cursor:pointer}',
    '.fp-chk button.ok{color:#15803d}.fp-chk button.bad{color:#b91c1c}',
    '.fp-chk button:hover{filter:brightness(.95)}',
    '.fp-group td{background:var(--dark2,#2a3a50);color:#a0c0e0;font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:6px 10px;text-align:left;font-family:Inter,sans-serif;white-space:normal}',
    '.fp-group td .th-note{display:inline;text-transform:none;font-weight:400;color:#8aa2bd}',
    '.fp-sticky{position:sticky;left:8px;display:inline-block;max-width:calc(100vw - 60px);white-space:normal}',
    '.fp-detail-row td{background:#f8fafc;text-align:left;white-space:normal;padding:8px 10px;font-family:Inter,sans-serif;font-size:.8rem;border-bottom:2px solid var(--accent2,#1a6ad4)}',
    '.fp-more{display:block;margin:8px auto 0}',
    '.fp-empty{padding:14px;text-align:center;color:var(--text2,#506880);font-size:.75rem}',
    '@media (max-width:600px){.fp-table td{padding:5px 6px;font-size:.72rem}.fp-table td.fp-head{min-width:92px;max-width:42vw}.fp-hint{display:none}}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('fp-style')) return;
    var st = document.createElement('style');
    st.id = 'fp-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function shuffleArr(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function FP(opts) {
    this.o = opts || {};
    this.id = String(this.o.id || 'default');
    this.key = 'leervlaams_fp_' + this.id;
    this.el = this.o.container;
    this.columns = (this.o.columns || []).filter(function (c) { return c && c.key != null; });
    this.presets = this.o.presets || [];
    var s = load(this.key, null) || {};
    this.state = {
      sel: Array.isArray(s.sel) && s.sel.length ? s.sel : null,
      hidden: Array.isArray(s.hidden) ? s.hidden : [],
      unhidden: Array.isArray(s.unhidden) ? s.unhidden : [],
      hideAll: !!s.hideAll,
      order: Array.isArray(s.order) ? s.order : null
    };
    this.mem = MEM[this.id] || (MEM[this.id] = { marks: {} });
    this.limit = CHUNK;
    this.detail = null; // {rowId, col}
    this.rows = [];
    this.view = [];
    var self = this;
    this._click = function (e) { self._onClick(e); };
    if (this.el) this.el.addEventListener('click', this._click);
  }

  FP.prototype._save = function () { save(this.key, this.state); };

  FP.prototype.getVisibleColumns = function () {
    var sel = this.state.sel;
    var keys = this.columns.map(function (c) { return c.key; });
    if (sel && !sel.some(function (k) { return keys.indexOf(k) >= 0; })) sel = null;
    return sel ? this.columns.filter(function (c) { return sel.indexOf(c.key) >= 0; }) : this.columns.slice();
  };

  FP.prototype.isHidden = function (key) {
    var s = this.state;
    return s.hideAll ? s.unhidden.indexOf(key) < 0 : s.hidden.indexOf(key) >= 0;
  };

  FP.prototype.getRows = function () { return this.view.slice(); };
  FP.prototype.presetOn = function (p) {
    var sel = this.state.sel, cols = this.columns;
    var keys = (p && p.keys || []).filter(function (k) { return cols.some(function (c) { return c.key === k; }); });
    return !!sel && keys.length > 0 && keys.every(function (k) { return sel.indexOf(k) >= 0; });
  };

  FP.prototype._ordered = function (rows) {
    var order = this.state.order;
    if (!order) return rows.slice();
    var pos = {};
    order.forEach(function (id, i) { pos[id] = i; });
    // sort inside each run of rows sharing the same group, so groups stay together
    var out = [], run = [], lastG;
    function flush() {
      run.sort(function (a, b) {
        var pa = pos[a.r.id], pb = pos[b.r.id];
        if (pa == null && pb == null) return a.i - b.i;
        if (pa == null) return 1; if (pb == null) return -1;
        return pa - pb;
      });
      run.forEach(function (x) { out.push(x.r); }); run = [];
    }
    rows.forEach(function (r, i) {
      if (run.length && r.group !== lastG) flush();
      lastG = r.group; run.push({ r: r, i: i });
    });
    flush();
    return out;
  };

  FP.prototype._mark = function (rowId, col) { return this.mem.marks[rowId + SEP + col]; };

  FP.prototype._cellHtml = function (row, i, col) {
    var raw = row.cells ? row.cells[col.key] : null;
    var txt = raw == null ? '' : String(raw);
    var v = esc(txt.trim());
    if (isNA(txt)) return '<td class="fp-cell fp-na" data-r="' + i + '" data-c="' + esc(col.key) + '">—</td>';
    var cls = 'fp-plain', inner = esc(txt);
    if (this.isHidden(col.key)) {
      var m = this._mark(row.id, col.key);
      if (!m) { cls = 'fp-cov'; inner = '▁▁▁'; }
      else if (m === 'rev') {
        cls = 'fp-rev';
        inner = '<span class="fp-val">' + esc(txt) + '</span><span class="fp-chk">' +
          '<button type="button" class="ok" data-mark="ok" title="I knew it">✓</button>' +
          '<button type="button" class="bad" data-mark="bad" title="I didn\'t know it">✗</button></span>';
      } else cls = m === 'ok' ? 'fp-ok' : 'fp-bad';
    }
    if (this.detail && this.detail.rowId === row.id && this.detail.col === col.key) cls += ' fp-active';
    return '<td class="fp-cell ' + cls + '" data-r="' + i + '" data-c="' + esc(col.key) + '" data-v="' + v + '">' + inner + '</td>';
  };

  FP.prototype._rowHtml = function (row, i, cols) {
    var tap = typeof this.o.onRowTap === 'function' ? ' tap' : '';
    var h = '<tr class="fp-row" data-r="' + i + '"><td class="fp-head' + tap + '" data-r="' + i + '">' +
      (row.head || '') + (row.sub ? '<span class="fp-sub">' + esc(row.sub) + '</span>' : '') + '</td>';
    for (var c = 0; c < cols.length; c++) h += this._cellHtml(row, i, cols[c]);
    return h + '</tr>';
  };

  FP.prototype._counts = function (cols) {
    var hid = cols.filter(function (c) { return this.isHidden(c.key); }, this);
    var m = 0, ok = 0, bad = 0, self = this;
    if (!hid.length) return null;
    this.view.forEach(function (row) {
      hid.forEach(function (c) {
        if (isNA(row.cells && row.cells[c.key])) return;
        m++;
        var k = self._mark(row.id, c.key);
        if (k === 'ok') ok++; else if (k === 'bad') bad++;
      });
    });
    return { m: m, ok: ok, bad: bad };
  };

  FP.prototype._countHtml = function (cols) {
    var c = this._counts(cols || this.getVisibleColumns());
    if (!c) return '';
    return c.ok + ' / ' + c.m + ' known' + (c.bad ? ' · ' + c.bad + ' ✗' : '');
  };

  FP.prototype.render = function () {
    if (!this.el) return;
    injectCss();
    var rows = [];
    try { rows = (this.o.getRows && this.o.getRows()) || []; } catch (e) { console.error('FormPractice getRows', e); }
    this.rows = rows;
    this.view = this._ordered(rows);
    var cols = this.getVisibleColumns();
    var st = this.state, self = this;
    var allCols = this.columns;
    var html = '<div class="fp-root" data-fp="' + esc(this.id) + '"><div class="fp-bar">';

    if (allCols.length > 1) {
      var chipsHtml = '';
      allCols.forEach(function (c) {
        var on = st.sel && st.sel.indexOf(c.key) >= 0;
        chipsHtml += '<button type="button" class="cat-btn fp-chip' + (on ? ' sel' : '') + '" data-act="col" data-key="' +
          esc(c.key) + '">' + esc(c.label) + '</button>';
      });
      if (this.presets.length) {
        // One segmented row: All · presets · Columns ▾ (the per-column chips fold away underneath).
        // presets add up (Present + Past …): one is "on" when all its columns are selected;
        // "Custom" when columns are selected that no "on" preset covers
        var covered = {};
        var segs = '';
        this.presets.forEach(function (p, pi) {
          var on = this.presetOn(p);
          if (on) p.keys.forEach(function (k) { covered[k] = 1; });
          var lbl = String(p.label), cut = lbl.indexOf(' (');
          segs += '<button type="button" class="fp-seg-btn fp-preset' + (on ? ' on' : '') + '" data-act="preset" data-i="' + pi +
            '" title="' + esc(lbl) + '">' + esc(cut > 0 ? lbl.slice(0, cut) : lbl) + '</button>';
        }, this);
        var custom = !!st.sel && st.sel.some(function (k) { return !covered[k]; });
        var open = this.mem.colsOpen != null ? this.mem.colsOpen : custom;
        html += '<div class="fp-line fp-main"><span class="fp-lbl">🎯 Practise</span><div class="fp-seg">' +
          '<button type="button" class="fp-seg-btn' + (st.sel ? '' : ' on') + '" data-act="all">All forms</button>' + segs +
          '<button type="button" class="fp-seg-btn fp-colbtn' + (custom ? ' on' : '') + (open ? ' open' : '') + '" data-act="cols" aria-expanded="' + open + '">' +
          (custom ? 'Custom · ' + st.sel.length : 'Columns') + ' <i class="fp-caret">▾</i></button></div></div>' +
          '<div class="fp-line fp-cols"' + (open ? '' : ' hidden') + '>' + chipsHtml + '</div>';
      } else {
        html += '<div class="fp-line fp-main"><span class="fp-lbl">🎯 Practise</span>' +
          '<button type="button" class="cat-btn fp-chip' + (st.sel ? '' : ' sel') + '" data-act="all">All</button>' + chipsHtml + '</div>';
      }
    }
    if (allCols.length) {
      html += '<div class="fp-line fp-tools">' +
        '<button type="button" class="cat-action-btn fp-tool' + (st.hideAll ? ' on' : '') + '" data-act="hideall">👁 Hide answers</button>' +
        '<button type="button" class="cat-action-btn fp-tool' + (st.order ? ' on' : '') + '" data-act="shuffle">🔀 Shuffle</button>' +
        (st.order ? '<button type="button" class="cat-action-btn fp-tool" data-act="unshuffle">⇅ Original order</button>' : '') +
        '<button type="button" class="cat-action-btn fp-tool" data-act="reset">↺ Reset</button>' +
        '<span class="fp-count"' + (this._counts(cols) ? '' : ' style="display:none"') + '>' + this._countHtml(cols) + '</span>' +
        '<span class="fp-hint">Tap a header to hide a column · tap a hidden cell to reveal, then ✓ / ✗</span></div>';
    }
    html += '</div>';

    if (!this.view.length) {
      html += '<div class="fp-empty">' + esc(this.o.emptyText || 'No words') + '</div></div>';
      this.el.innerHTML = html;
      return;
    }

    html += '<div class="table-wrap fp-wrap"><table class="fp-table"><thead><tr><th class="fp-h0">' + esc(this.o.rowHeader || '') + '</th>';
    cols.forEach(function (c) {
      var hid = self.isHidden(c.key);
      html += '<th class="fp-th' + (hid ? ' hid' : '') + '" data-col="' + esc(c.key) + '" title="Tap to ' + (hid ? 'show' : 'hide') + ' this column">' +
        esc(c.label) + '<i class="fp-eye">' + (hid ? '🙈' : '👁') + '</i>' +
        (c.note ? '<span class="th-note">' + esc(c.note) + '</span>' : '') + '</th>';
    });
    html += '</tr></thead><tbody>' + this._bodyHtml(cols) + '</tbody></table></div>';
    var left = this.view.length - Math.min(this.limit, this.view.length);
    if (left > 0) html += '<button type="button" class="cat-action-btn fp-more" data-act="more">Show more (' + left + ' left)</button>';
    html += '</div>';
    this.el.innerHTML = html;
    if (this.detail) {
      var d = this.detail; this.detail = null;
      this._openDetail(d.rowId, d.col, true);
    }
  };

  FP.prototype._bodyHtml = function (cols) {
    var n = Math.min(this.limit, this.view.length), h = '', lastG, span = cols.length + 1;
    for (var i = 0; i < n; i++) {
      var r = this.view[i];
      if (r.group != null && r.group !== lastG) {
        h += '<tr class="fp-group"><td colspan="' + span + '"><span class="fp-sticky">' + r.group + '</span></td></tr>';
      }
      lastG = r.group;
      h += this._rowHtml(r, i, cols);
    }
    return h;
  };

  FP.prototype._tr = function (i) {
    return this.el.querySelector('tr.fp-row[data-r="' + i + '"]');
  };

  FP.prototype._idx = function (rowId) {
    for (var i = 0; i < this.view.length; i++) if (this.view[i].id === rowId) return i;
    return -1;
  };

  FP.prototype._closeDetail = function () {
    var old = this.el.querySelector('tr.fp-detail-row');
    if (old) old.parentNode.removeChild(old);
    var act = this.el.querySelectorAll('.fp-active');
    for (var k = 0; k < act.length; k++) act[k].classList.remove('fp-active');
    this.detail = null;
  };

  // col === null → row (head) tap
  FP.prototype._openDetail = function (rowId, col, silent) {
    var i = this._idx(rowId);
    if (i < 0 || i >= this.limit) return;
    var html = null;
    try {
      html = col == null ? (this.o.onRowTap && this.o.onRowTap(rowId)) : (this.o.onCellTap && this.o.onCellTap(rowId, col));
    } catch (e) { console.error('FormPractice detail', e); }
    if (!html) return;
    var tr = this._tr(i);
    if (!tr) return;
    var span = this.getVisibleColumns().length + 1;
    var d = document.createElement('tr');
    d.className = 'fp-detail-row';
    d.innerHTML = '<td colspan="' + span + '"><div class="fp-sticky fp-detail">' + html + '</div></td>';
    tr.parentNode.insertBefore(d, tr.nextSibling);
    var cell = col == null ? tr.querySelector('td.fp-head') : tr.querySelector('td.fp-cell[data-c="' + cssEsc(col) + '"]');
    if (cell) cell.classList.add('fp-active');
    this.detail = { rowId: rowId, col: col };
  };

  function cssEsc(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  FP.prototype._toggleDetail = function (rowId, col) {
    var same = this.detail && this.detail.rowId === rowId && this.detail.col === col;
    this._closeDetail();
    if (!same) this._openDetail(rowId, col);
  };

  FP.prototype._refreshCell = function (i, colKey) {
    var tr = this._tr(i);
    var td = tr && tr.querySelector('td.fp-cell[data-c="' + cssEsc(colKey) + '"]');
    var col = this.columns.filter(function (c) { return c.key === colKey; })[0];
    if (!td || !col) return;
    var tmp = document.createElement('tbody');
    tmp.innerHTML = '<tr>' + this._cellHtml(this.view[i], i, col) + '</tr>';
    td.parentNode.replaceChild(tmp.firstChild.firstChild, td);
    var cnt = this.el.querySelector('.fp-count');
    if (cnt) { cnt.textContent = this._countHtml(); cnt.style.display = this._counts(this.getVisibleColumns()) ? '' : 'none'; }
  };

  FP.prototype._onClick = function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('tr.fp-detail-row')) return; // detail content handles its own clicks
    var st = this.state;
    var btn = t.closest('[data-act]');
    if (btn && this.el.contains(btn)) {
      var act = btn.getAttribute('data-act');
      if (act === 'all') st.sel = null;
      else if (act === 'col') {
        var k = btn.getAttribute('data-key');
        if (!st.sel) st.sel = [k];
        else if (st.sel.indexOf(k) >= 0) st.sel = st.sel.filter(function (x) { return x !== k; });
        else st.sel = st.sel.concat([k]);
        if (!st.sel.length) st.sel = null;
      } else if (act === 'preset') {
        var p = this.presets[+btn.getAttribute('data-i')];
        var keys = (p && p.keys || []).filter(function (k2) { return this.columns.some(function (c) { return c.key === k2; }); }, this);
        var cur = st.sel || [];
        if (!keys.length) st.sel = null;
        else if (this.presetOn(p)) {
          // switch off: drop its columns, except those another "on" preset still needs
          var keep = {};
          this.presets.forEach(function (q) { if (q !== p && this.presetOn(q)) q.keys.forEach(function (k2) { keep[k2] = 1; }); }, this);
          st.sel = cur.filter(function (k2) { return keys.indexOf(k2) < 0 || keep[k2]; });
        } else st.sel = cur.concat(keys.filter(function (k2) { return cur.indexOf(k2) < 0; }));
        if (st.sel && !st.sel.length) st.sel = null;
      } else if (act === 'cols') {
        var box = this.el.querySelector('.fp-cols');
        this.mem.colsOpen = box ? box.hidden : true;
        if (box) box.hidden = !this.mem.colsOpen;
        btn.classList.toggle('open', this.mem.colsOpen);
        btn.setAttribute('aria-expanded', String(this.mem.colsOpen));
        return;
      } else if (act === 'hideall') {
        st.hideAll = !st.hideAll; st.hidden = []; st.unhidden = [];
      } else if (act === 'shuffle') {
        st.order = shuffleArr(this.rows.map(function (r) { return r.id; }));
      } else if (act === 'unshuffle') {
        st.order = null;
      } else if (act === 'reset') {
        this.mem.marks = {};
      } else if (act === 'more') {
        this.limit += CHUNK;
        this.render();
        return;
      } else return;
      this._save();
      this.render();
      return;
    }
    var th = t.closest('th.fp-th');
    if (th && this.el.contains(th)) {
      var key = th.getAttribute('data-col');
      var list = st.hideAll ? 'unhidden' : 'hidden';
      var ix = st[list].indexOf(key);
      if (ix >= 0) st[list].splice(ix, 1); else st[list].push(key);
      this._save();
      this.render();
      return;
    }
    var mk = t.closest('[data-mark]');
    var td = t.closest('td.fp-cell');
    if (td && this.el.contains(td)) {
      var i = +td.getAttribute('data-r'), c = td.getAttribute('data-c'), row = this.view[i];
      if (!row) return;
      var mkey = row.id + SEP + c;
      if (mk) { this.mem.marks[mkey] = mk.getAttribute('data-mark'); this._refreshCell(i, c); return; }
      if (td.classList.contains('fp-cov')) { this.mem.marks[mkey] = 'rev'; this._refreshCell(i, c); return; }
      this._toggleDetail(row.id, c);
      return;
    }
    var head = t.closest('td.fp-head');
    if (head && this.el.contains(head) && typeof this.o.onRowTap === 'function') {
      var r2 = this.view[+head.getAttribute('data-r')];
      if (r2) this._toggleDetail(r2.id, null);
    }
  };

  FP.prototype.destroy = function () {
    if (this.el) {
      this.el.removeEventListener('click', this._click);
      this.el.innerHTML = '';
    }
    this.el = null;
  };

  window.FormPractice = {
    version: 1,
    CHUNK: CHUNK,
    create: function (opts) { return new FP(opts); },
    _mem: MEM
  };
})();
