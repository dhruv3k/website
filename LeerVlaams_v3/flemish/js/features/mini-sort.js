// ─── mini-sort.js: "Arrange by" for the Adjectives tab ───
// Contract: js/features/README.md. Data: grammar/mini/ext/adj_meta.js → window.ADJ_META[nl] =
//   { feel: 'pos'|'neg'|'neu', pre: 'on-'|…|null, suf: '-ig'|…|null, opp: [{nl,en}], syn: [{nl,en}] }
// Loads after mini-plus.js (alphabetical) and wraps window.renderMiniTab.
//  • Arrange by Topic (the original sections) | Feeling | Prefix & suffix | Opposites | Synonyms.
//    The tab's sections are regrouped in place (same item objects), so card taps, exercises and
//    search keep working. Choice persisted in localStorage 'leervlaams_arrange_<tab>'.
//  • Every adjective gets item.relHtml / item.relText ("↔ klein · ≈ enorm"), which mini-plus shows
//    under the English (cards) and after it (compact table).
(function () {
  'use strict';
  if (!window.MINI_TABS || typeof window.renderMiniTab !== 'function') return;

  var TAB = 'adjectives';
  var cfg = MINI_TABS[TAB];
  var META = window.ADJ_META || {};
  if (!cfg) return;

  var KEY = 'leervlaams_arrange_' + TAB;
  var MODES = [
    { k: 'topic', label: 'Topic' },
    { k: 'feel', label: '😊 Feeling' },
    { k: 'affix', label: 'Prefix & suffix' },
    { k: 'opp', label: '↔ Opposites' },
    { k: 'syn', label: '≈ Synonyms' }
  ];
  var AFFIX_NOTE = {
    'on-': 'not … (un-): onmogelijk = impossible',
    'be-': 'made from a verb or noun',
    'ge-': 'made from a verb',
    'ver-': 'made from a verb',
    'licht-': 'a light shade',
    'donker-': 'a dark shade',
    '-ig': 'like English -y: zon → zonnig (sunny)',
    '-lijk': 'like English -ly / -ful: vriend → vriendelijk',
    '-isch': 'like English -ic / -ical',
    '-baar': 'like English -able: bruikbaar = usable',
    '-zaam': 'like English -some / -ful',
    '-loos': 'like English -less',
    '-achtig': 'like English -ish / -like: regen → regenachtig',
    '-end': 'present participle of a verb (-ing): vermoeien → vermoeiend',
    '-ief': 'like English -ive',
    '-eel': 'like English -al',
    '-kleurig': '-coloured',
    '-s': 'made from a noun'
  };

  var topicSections = cfg.sections.slice();
  var allItems = [];
  topicSections.forEach(function (s) { (s.items || []).forEach(function (it) { allItems.push({ it: it, sec: s }); }); });
  var byNl = {};
  allItems.forEach(function (x) { byNl[String(x.it.nl).toLowerCase()] = x.it; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function meta(it) { return META[it.nl] || null; }
  function words(list) { return (list || []).filter(function (w) { return w && w.nl; }); }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY)); return MODES.some(function (m) { return m.k === v; }) ? v : 'topic'; } catch (e) { return 'topic'; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }

  // ── relation line on every adjective ──
  allItems.forEach(function (x) {
    var m = meta(x.it);
    if (!m) return;
    var opp = words(m.opp), syn = words(m.syn), h = [], t = [];
    if (opp.length) {
      h.push('<span class="ms-opp" title="opposite">↔ ' + opp.map(function (w) { return '<span title="' + esc(w.en) + '">' + esc(w.nl) + '</span>'; }).join(', ') + '</span>');
      t.push('↔ ' + opp.map(function (w) { return w.nl; }).join(', '));
    }
    if (syn.length) {
      h.push('<span class="ms-syn" title="similar">≈ ' + syn.map(function (w) { return '<span title="' + esc(w.en) + '">' + esc(w.nl) + '</span>'; }).join(', ') + '</span>');
      t.push('≈ ' + syn.map(function (w) { return w.nl; }).join(', '));
    }
    if (h.length) { x.it.relHtml = h.join(' '); x.it.relText = t.join('  '); }
  });

  // ── groupings ──
  function sec(heading, note, items, pair) { return { heading: heading, note: note || '', items: items, _pair: !!pair }; }

  function byFeel() {
    var g = { pos: [], neg: [], neu: [] };
    allItems.forEach(function (x) { var m = meta(x.it); (g[m && g[m.feel] ? m.feel : 'neu']).push(x.it); });
    return [
      sec('😊 Positive', 'words you use to praise or for good things', g.pos),
      sec('😟 Negative', 'words for bad or unpleasant things', g.neg),
      sec('😐 Neutral', 'describing, measuring or intensifying', g.neu)
    ];
  }

  function byAffix() {
    var groups = {}, order = [];
    allItems.forEach(function (x) {
      var m = meta(x.it) || {}, k = m.pre || m.suf || '';
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(x.it);
    });
    order.sort(function (a, b) {
      if (!a) return 1; if (!b) return -1;                       // simple words last
      var pa = /-$/.test(a), pb = /-$/.test(b);                   // prefixes first
      if (pa !== pb) return pa ? -1 : 1;
      return groups[b].length - groups[a].length || a.localeCompare(b);
    });
    return order.map(function (k) {
      if (!k) return sec('Simple words', 'no prefix or suffix', groups[k]);
      var prefix = /-$/.test(k);
      return sec((prefix ? 'Prefix ' : 'Suffix ') + k, AFFIX_NOTE[k] || '', groups[k]);
    });
  }

  // connected groups over opp / syn links between words that are both in the tab
  function clusters(field, joiner, restHeading, restNote, noneHeading, noneNote) {
    var seen = new Set(), out = [], rest = [], none = [];
    allItems.forEach(function (x) {
      var it = x.it;
      if (seen.has(it)) return;
      // direct links only: words with two senses (knap = handsome / clever, schoon = beautiful / clean)
      // would otherwise chain unrelated words into one group
      var group = [it];
      seen.add(it);
      words(meta(it) && meta(it)[field]).forEach(function (w) {
        var other = byNl[String(w.nl).toLowerCase()];
        if (other && !seen.has(other)) { seen.add(other); group.push(other); }
      });
      if (group.length > 1) {
        out.push(sec(group[0].nl + joiner + group.slice(1).map(function (g) { return g.nl; }).join(' / '), '', group, true));
      } else {
        var m0 = meta(it);
        (words(m0 && m0[field]).length ? rest : none).push(it);
      }
    });
    if (rest.length) out.push(sec(restHeading, restNote, rest));
    if (none.length) out.push(sec(noneHeading, noneNote, none));
    return out;
  }

  function build(mode) {
    if (mode === 'feel') return byFeel();
    if (mode === 'affix') return byAffix();
    if (mode === 'opp') return clusters('opp', ' ↔ ', 'Opposite not in this list', 'the opposite is shown on each card', 'No clear opposite', 'colours, intensifiers …');
    if (mode === 'syn') return clusters('syn', ' ≈ ', 'Synonym not in this list', 'the similar words are shown on each card', 'No close synonym', '');
    return topicSections.slice();
  }

  var current = load();
  function apply() { cfg.sections = build(current).filter(function (s) { return s.items && s.items.length; }); }
  apply();

  // ── bar + pair layout ──
  function barHtml() {
    return '<div class="ms-bar"><span class="ms-lbl">Arrange by</span><div class="ms-seg">' +
      MODES.map(function (m) {
        return '<button type="button" class="ms-btn' + (m.k === current ? ' on' : '') + '" data-ms="' + m.k + '">' + m.label + '</button>';
      }).join('') + '</div></div>';
  }

  function isCompact() { return !!document.querySelector('#mini-vocab-' + TAB + ' .mp-compact'); }

  function pairLayout(container) {
    // full view: put each pair/cluster (header + its card grid) in a box, boxes side by side
    var grids = container.querySelectorAll(':scope > .card-grid');
    var wrap = null;
    cfg.sections.forEach(function (s, i) {
      var grid = grids[i];
      if (!grid) return;
      var hdr = grid.previousElementSibling && grid.previousElementSibling.classList.contains('conn-type-header') ? grid.previousElementSibling : null;
      if (!s._pair) { wrap = null; return; }
      if (!wrap) { wrap = document.createElement('div'); wrap.className = 'ms-pairs'; grid.parentNode.insertBefore(wrap, hdr || grid); }
      var box = document.createElement('div');
      box.className = 'ms-pair';
      if (hdr) { hdr.style.marginTop = '0'; box.appendChild(hdr); }
      box.appendChild(grid);
      wrap.appendChild(box);
    });
  }

  var inner = window.renderMiniTab;
  window.renderMiniTab = function (tabKey) {
    var r = inner.apply(this, arguments);
    if (tabKey !== TAB) return r;
    try {
      var container = document.getElementById('mini-vocab-' + TAB);
      if (!container) return r;
      container.insertAdjacentHTML('afterbegin', barHtml());
      container.classList.toggle('ms-mode-pairs', current === 'opp' || current === 'syn');
      if ((current === 'opp' || current === 'syn') && !isCompact()) pairLayout(container);
    } catch (e) { console.error('mini-sort', e); }
    return r;
  };

  function arrange(mode) {
    if (!MODES.some(function (m) { return m.k === mode; })) return;
    current = mode; save(mode); apply();
    window.renderMiniTab(TAB);
  }

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.ms-btn[data-ms]');
    if (b) arrange(b.getAttribute('data-ms'));
  });

  var st = document.createElement('style');
  st.id = 'ms-style';
  st.textContent = [
    '.ms-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px;padding:12px 14px;border-radius:var(--radius-lg,14px);background:var(--surface,#fff);border:1px solid var(--border,#e2e8f0);box-shadow:var(--shadow,none)}',
    '.ms-lbl{font-size:.74rem;font-weight:600;color:var(--text3,#626b7c);min-width:64px}',
    '.ms-seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:12px;background:var(--surface2,#f2f5f9);border:1px solid var(--border,#e2e8f0)}',
    '.ms-btn{border:0;background:transparent;color:var(--text2,#4b5566);font:inherit;font-size:.82rem;font-weight:600;padding:6px 12px;border-radius:9px;cursor:pointer;white-space:nowrap}',
    '.ms-btn:hover{color:var(--text,#1a2332)}',
    '.ms-btn.on{background:var(--surface,#fff);color:var(--text,#1a2332);box-shadow:var(--shadow,0 1px 3px rgba(0,0,0,.12))}',
    'html[data-ui="dark"] .ms-btn.on{background:var(--hover,#2a3242)}',
    '.mp-rel{font-size:.74rem;margin:2px 0 4px;color:var(--text2,#4b5566);display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center}',
    '.ms-opp{color:var(--het,#c2410c);font-weight:600}',
    '.ms-syn{color:var(--de,#2563eb);font-weight:600}',
    '.ms-pairs{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:14px;margin:8px 0 14px}',
    '.ms-pair{border:1px solid var(--border,#e2e8f0);border-radius:var(--radius-lg,14px);padding:10px;background:var(--surface2,#f7f9fc)}',
    '.ms-pair .card-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}',
    '@media (max-width:600px){.ms-pairs{grid-template-columns:1fr}.ms-lbl{min-width:0}}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(st);

  window.MiniSort = { arrange: arrange, modes: MODES.map(function (m) { return m.k; }), get mode() { return current; }, build: build };
  window.renderMiniTab(TAB);
})();
