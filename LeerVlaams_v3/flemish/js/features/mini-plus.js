// ─── mini-plus.js (UI-B): de/het + word forms and compact tables for the 20 mini tabs ───
// Contract: js/features/README.md, data format: grammar/mini/ext/README.md.
//  a. mergeMiniExtensions(): MINI_EXT[tab][nl] → item.forms (every item with that exact nl)
//  b. Full view: a small forms line under the Dutch word of each vocab card (+ de/het badge)
//  c. Compact view (APP.viewMode === 'compact'): one FormPractice table per tab, a group row per
//     section heading; form columns derived from the tab's data; tap → one example sentence
//  d. Re-renders on app:viewmodechange (themechange already re-renders via refreshAllTabs)
(function () {
  'use strict';
  if (!window.MINI_TABS || typeof window.renderMiniTab !== 'function') return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mode() { return (window.APP && APP.viewMode === 'compact') ? 'compact' : 'full'; }
  function has(v) { return v != null && String(v).trim() !== '' && v !== '—'; }
  var ART_RE = /^(de|het)\s+/i;

  // ── CSS ──
  var CSS = [
    '.mp-forms{font-size:.62rem;color:var(--text3,#7a9cc0);margin:1px 0 3px;line-height:1.35;font-family:"IBM Plex Mono",monospace;overflow-wrap:break-word}',
    '.mp-forms .mp-sep{opacity:.6;margin:0 2px}',
    '.mp-art{display:inline-block;font-family:Inter,sans-serif;font-size:.6rem;font-weight:700;line-height:1;padding:2px 5px;border-radius:6px;color:#fff;vertical-align:1px;margin-right:3px}',
    '.mp-art.de{background:var(--accent2,#1a6ad4)}.mp-art.het{background:var(--accent,#e85d2a)}',
    '.mp-emoji{font-size:1.15rem;margin-right:5px;vertical-align:-2px}',
    '.mp-compact .fp-head .speak-btn{padding:2px 4px;font-size:.8rem;margin-left:2px}',
    '.mp-sent .sent-nl{font-size:.86rem;margin-bottom:3px}',
    '.mp-sent .mp-en{font-size:.72rem;color:var(--text2,#506880);font-style:italic}',
    'mark.mp-hit{background:color-mix(in srgb,#f59e0b 28%,transparent);color:inherit;border-radius:4px;padding:0 2px;font-weight:700}',
    '.mp-miss{font-size:.72rem;color:var(--text2,#506880);margin-bottom:4px}',
    '.mp-sent .mp-sbtns{display:flex;gap:6px;align-items:center;margin-top:6px}',
    '.mp-sent .mp-idx{font-size:.62rem;color:var(--text3,#7a9cc0)}',
    '.mp-dlg-toggle{margin:12px 0 6px}',
    '.mp-wo{margin-bottom:8px}'
  ].join('\n');
  function injectCss() {
    if (document.getElementById('mp-style')) return;
    var st = document.createElement('style'); st.id = 'mp-style'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  // ── a. merge ──
  // MINI_ADD (grammar/mini/ext/add_*.js): new items / sections for existing tabs.
  //   [{ tab, section, note?, items:[{ emoji, nl, en, forms?, sentences:[{nl,en,tags,visuals}] }] }]
  // Appends to the section with that heading (created at the end if missing); an item whose nl is
  // already in the tab is skipped. New sentences are added to the search index.
  function mergeMiniAdditions() {
    var add = window.MINI_ADD || [];
    var res = { added: 0, skipped: [], sections: 0 };
    var entries = [];
    add.forEach(function (blk) {
      var cfg = blk && MINI_TABS[blk.tab];
      if (!cfg) { res.skipped.push((blk && blk.tab) + ' (unknown tab)'); return; }
      var seen = {};
      cfg.sections.forEach(function (s) { (s.items || []).forEach(function (it) { seen[String(it.nl).toLowerCase()] = 1; }); });
      var sec = null;
      cfg.sections.forEach(function (s) { if (!sec && (s.heading || null) === (blk.section || null)) sec = s; });
      if (!sec) {
        sec = { heading: blk.section || null, note: blk.note || '', items: [] };
        cfg.sections.push(sec); res.sections++;
      }
      (blk.items || []).forEach(function (it) {
        if (!it || !it.nl) return;
        var k = String(it.nl).toLowerCase();
        if (seen[k]) { res.skipped.push(blk.tab + ': ' + it.nl); return; }
        seen[k] = 1;
        sec.items.push(it); res.added++;
        (it.sentences || []).forEach(function (s) {
          entries.push({ tab: cfg.title, category: it.nl, colLabel: sec.heading || 'Example', sent: s });
        });
      });
    });
    if (entries.length && typeof window.registerSentences === 'function') window.registerSentences(entries);
    if (res.skipped.length) console.warn('mergeMiniAdditions: skipped', res.skipped);
    window.MINI_ADD_STATS = res;
    return res;
  }

  function mergeMiniExtensions() {
    var ext = window.MINI_EXT || {};
    var res = { merged: 0, unmatched: [] };
    Object.keys(ext).forEach(function (tab) {
      var cfg = MINI_TABS[tab], map = ext[tab] || {};
      if (!cfg) { res.unmatched.push(tab + ' (unknown tab)'); return; }
      var byNl = {};
      cfg.sections.forEach(function (s) {
        (s.items || []).forEach(function (it) { (byNl[it.nl] = byNl[it.nl] || []).push(it); });
      });
      Object.keys(map).forEach(function (nl) {
        var items = byNl[nl];
        if (!items) { res.unmatched.push(tab + ': ' + nl); return; }
        items.forEach(function (it) { it.forms = map[nl]; });
        res.merged++;
      });
    });
    if (res.unmatched.length) console.warn('mergeMiniExtensions: ' + res.unmatched.length + ' unmatched key(s)', res.unmatched);
    window.MINI_EXT_STATS = res;
    return res;
  }
  window.mergeMiniExtensions = mergeMiniExtensions;

  function artBadge(art) {
    return art === 'de' || art === 'het' ? '<span class="mp-art ' + art + '">' + art + '</span>' : '';
  }
  function dropLastWord(s) {
    var w = String(s).trim().split(/\s+/);
    return w.length > 1 ? w.slice(0, -1).join(' ') : w[0];
  }
  function auxForm(aux) { return aux === 'zijn' ? 'is' : aux === 'hebben' ? 'heeft' : (aux || ''); }
  function nounOf(item) {
    var f = item.forms || {};
    if (has(f.word)) return f.word;
    return item.nl.replace(ART_RE, '');
  }

  // A short plain-text summary (used in the full-view line and the compact catch-all column).
  function formsParts(f) {
    if (!f) return [];
    var p = [];
    switch (f.pos) {
      case 'noun':
        if (has(f.pl)) p.push(f.pl);
        if (has(f.dim)) p.push(f.dim);
        break;
      case 'adj':
        if (has(f.de)) p.push(dropLastWord(f.de) + ' …');
        if (has(f.het)) p.push(dropLastWord(f.het) + ' …' + (has(f.een) ? ' / ' + dropLastWord(f.een) + ' …' : ''));
        else if (has(f.een)) p.push(dropLastWord(f.een) + ' …');
        if (has(f.comp)) p.push(f.comp);
        if (has(f.sup)) p.push(f.sup);
        break;
      case 'det':
        if (has(f.de) && has(f.het) && dropLastWord(f.de) === dropLastWord(f.het)) p.push(dropLastWord(f.de) + ' (de/het)');
        else {
          if (has(f.de)) p.push(dropLastWord(f.de) + ' (de)');
          if (has(f.het)) p.push(dropLastWord(f.het) + ' (het)');
        }
        break;
      case 'verb':
        if (has(f.part)) p.push((has(f.aux) ? auxForm(f.aux) + ' ' : '') + f.part);
        break;
      case 'num':
        if (has(f.ord)) p.push(f.ord);
        break;
      default:
        if (has(f.art) && has(f.word)) p.push(f.art + ' ' + f.word);
    }
    if (has(f.note)) p.push(f.note);
    return p;
  }

  // ── b. full view ──
  function decorateFull(tabKey) {
    var cfg = MINI_TABS[tabKey];
    var container = document.getElementById('mini-vocab-' + tabKey);
    if (!container) return;
    var grids = container.querySelectorAll('.card-grid');
    cfg.sections.forEach(function (section, sIdx) {
      var grid = grids[sIdx];
      if (!grid) return;
      var cards = grid.querySelectorAll('.vocab-card');
      section.items.forEach(function (item, idx) {
        var f = item.forms, card = cards[idx];
        if (card && item.relHtml) {
          var enEl = card.querySelector('.card-en');
          if (enEl) enEl.insertAdjacentHTML('afterend', '<div class="mp-rel">' + item.relHtml + '</div>');
        }
        if (!f || !card) return;
        var nlEl = card.querySelector('.card-nl');
        if (!nlEl) return;
        var parts = formsParts(f).map(esc);
        var art = f.pos === 'noun' ? f.art : null;
        if (art && !ART_RE.test(item.nl)) nlEl.insertAdjacentHTML('afterbegin', artBadge(art));
        var html = (art ? artBadge(art) + (parts.length ? '<span class="mp-sep">·</span> ' : '') : '') + parts.join('<span class="mp-sep"> · </span>');
        if (!html) return;
        var title = [f.de, f.het, f.een].filter(has).join(' · ');
        nlEl.insertAdjacentHTML('afterend', '<div class="mp-forms"' + (title ? ' title="' + esc(title) + '"' : '') + '>' + html + '</div>');
      });
    });
  }

  // ── c. compact view ──
  var GROUPS = {
    noun: [{ key: 'art', label: 'Article', note: 'de / het' }, { key: 'pl', label: 'Plural' }, { key: 'dim', label: 'Diminutive' }],
    adj: [{ key: 'de', label: 'met de-woord' }, { key: 'het', label: 'met het-woord' }, { key: 'een', label: 'een + het-woord' },
          { key: 'comp', label: 'Comparatief' }, { key: 'sup', label: 'Superlatief' }],
    det: [{ key: 'de', label: 'de-woord' }, { key: 'het', label: 'het-woord' }],
    verb: [{ key: 'part', label: 'Voltooid deelwoord', note: 'perfectum' }]
  };
  var GROUP_ORDER = ['noun', 'adj', 'det', 'verb'];

  function allItems(cfg) {
    var out = [];
    cfg.sections.forEach(function (s, sIdx) {
      (s.items || []).forEach(function (it, idx) { out.push({ item: it, sIdx: sIdx, idx: idx, section: s }); });
    });
    return out;
  }

  function tabColumns(cfg) {
    var list = allItems(cfg), counts = {}, total = list.length;
    list.forEach(function (x) { var p = x.item.forms && x.item.forms.pos; if (GROUPS[p]) counts[p] = (counts[p] || 0) + 1; });
    // a pos gets its own columns when it is >= 25% of the tab or the most common pos of a section
    var major = {};
    cfg.sections.forEach(function (s) {
      var c = {}, best = null;
      (s.items || []).forEach(function (it) { var p = it.forms && it.forms.pos; if (GROUPS[p]) c[p] = (c[p] || 0) + 1; });
      Object.keys(c).forEach(function (p) { if (!best || c[p] > c[best]) best = p; });
      if (best && c[best] >= 2) major[best] = 1;
    });
    // de/het columns only pay off when enough words really change (deze/dit); otherwise (pronouns: mijn tafel /
    // mijn huis) the forms go into one compact "Forms / note" column
    var detDiff = list.filter(function (x) { return detChanges(x.item.forms); }).length;
    var groups = GROUP_ORDER.filter(function (g) {
      if (g === 'det' && detDiff < Math.max(6, total * 0.2)) return false;
      return counts[g] && (major[g] || counts[g] >= total * 0.25);
    });
    var cols = [], seen = {};
    groups.forEach(function (g) {
      GROUPS[g].forEach(function (c) {
        if (seen[c.key]) return;
        seen[c.key] = 1;
        var c2 = { key: c.key, label: c.label }; if (c.note) c2.note = c.note;
        if (g === 'det' && groups.indexOf('adj') >= 0) return; // adj de/het columns already cover det
        cols.push(c2);
      });
    });
    // catch-all for items whose forms don't fit the chosen columns (notes, ordinals, a stray verb …)
    var needX = list.some(function (x) { return x.item.forms && has(cellsFor(x.item, groups).x); });
    if (needX) cols.push({ key: 'x', label: groups.length ? 'Other forms' : 'Forms / note' });
    return { cols: cols, groups: groups };
  }

  function firstW(s) { return String(s || '').trim().split(/\s+/)[0].toLowerCase(); }
  function detChanges(f) { return !!(f && f.pos === 'det' && has(f.de) && has(f.het) && firstW(f.de) !== firstW(f.het)); }
  function cellsFor(item, groups) {
    var f = item.forms || {}, c = {};
    if (groups.indexOf(f.pos) >= 0) {
      if (f.pos === 'noun') { c.art = f.art; c.pl = f.pl; c.dim = f.dim; }
      else if (f.pos === 'adj' || f.pos === 'det') { c.de = f.de; c.het = f.het; if (f.pos === 'adj') { c.een = f.een; c.comp = f.comp; c.sup = f.sup; } }
      else if (f.pos === 'verb') c.part = has(f.part) ? (has(f.aux) ? auxForm(f.aux) + ' ' : '') + f.part : null;
      if (has(f.note)) c.x = f.note;
    } else if (f.pos === 'det' && (has(f.de) || has(f.het))) {
      var dw = has(f.de) ? String(f.de).trim().split(/\s+/)[0] : '', hw = has(f.het) ? String(f.het).trim().split(/\s+/)[0] : '';
      // only when the form really changes (onze/ons, deze/dit); mijn, zijn, hun … stay the same: nothing to show
      var t = !dw || !hw ? (dw ? dw + ' (de only)' : hw + ' (het only)') : detChanges(f) ? dw + ' (de) · ' + hw + ' (het)' : '';
      var parts = [t, has(f.note) ? f.note : ''].filter(Boolean);
      if (parts.length) c.x = parts.join(' · ');
    } else {
      var p = formsParts(item.forms);
      if (f.pos === 'noun' && has(f.art)) p.unshift(f.art + ' ' + nounOf(item));
      if (p.length) c.x = p.join(' · ');
    }
    Object.keys(c).forEach(function (k) { if (!has(c[k])) c[k] = '—'; });
    return c;
  }

  var sentIdx = {};   // 'tab|rowId' -> index
  var fps = {};       // tab -> FormPractice instance

  function itemFor(tabKey, rowId) {
    var m = /^s(\d+)_(\d+)$/.exec(rowId);
    var cfg = MINI_TABS[tabKey];
    return m && cfg.sections[+m[1]] ? cfg.sections[+m[1]].items[+m[2]] : null;
  }

  // The form a tapped cell stands for, as search strings in order of preference.
  function formsToFind(item, colKey, cell) {
    var f = item.forms || {};
    if (!has(cell)) return null;
    cell = String(cell).replace(/\s*\([^)]*\)\s*$/, '');   // "de oranje bal (oranje never changes)" → the phrase only
    var w = cell.trim().split(/\s+/), out = [];
    if (colKey === 'art') { if (has(f.art)) out.push(f.art + ' ' + nounOf(item)); }
    else if (colKey === 'part') out.push(String(f.part || w[w.length - 1]));
    else if (colKey === 'sup') { var b = String(cell).replace(/^het\s+/, ''); out.push(b + 'e', b, 'het ' + b); }
    else if (colKey === 'de' || colKey === 'het' || colKey === 'een') {
      if (f.pos === 'adj' && w.length >= 3) { out.push(String(cell), w.slice(1, -1).join(' ')); out.attr = w.slice(1, -1).join(' '); }   // "de grote tafel" → grote, before a noun
      else if (w.length > 2 && /^(de|het)$/i.test(w[1])) out.push(String(cell), w[0] + ' ' + w[1]);   // "al de koffie" → al de
      else out.push(String(cell), w[0]);                                                          // det: "deze tafel" → deze
    } else if (colKey === 'x') return null;
    else out.push(String(cell));
    // "auto/wagen" → "de auto", "de wagen"; "auto's/wagens" → each on its own
    var exp = [], attr = out.attr || null;
    out.forEach(function (x) {
      var m = /^(.*?)(\S*\/\S*)(.*)$/.exec(String(x));
      if (!m) { exp.push(x); return; }
      m[2].split('/').forEach(function (alt) { if (alt) exp.push((m[1] + alt + m[3]).trim()); });
    });
    var res = exp.filter(function (x, i, a) { return has(x) && a.indexOf(x) === i; });
    res.attr = attr;
    return res;
  }

  // MINI_FORMSENT: [{tab, item, col, nl, en}] example sentences for one form (plural, diminutive, de-phrase …)
  var FS = null;
  function formSents(tab, itemNl) {
    if (!FS) {
      FS = {};
      (window.MINI_FORMSENT || []).forEach(function (e) {
        if (!e || !e.nl || e.skip) return;
        var k = e.tab + '|' + e.item; (FS[k] || (FS[k] = [])).push({ nl: e.nl, en: e.en || '' });
      });
    }
    return FS[tab + '|' + itemNl] || [];
  }

  // every sentence in the app (word tabs, dialogues, verbs), indexed by word, built on first use
  var CORPUS = null;
  function corpus() {
    if (CORPUS) return CORPUS;
    var list = [], byWord = {}, seen = {};
    function add(s) {
      if (!s || !s.nl || s.nl === '—' || seen[s.nl]) return;
      seen[s.nl] = 1;
      var i = list.push({ nl: s.nl, en: s.en || '' }) - 1;
      String(s.nl).toLowerCase().split(/[^a-zà-ÿ'’-]+/).forEach(function (t) { if (t) (byWord[t] || (byWord[t] = [])).push(i); });
    }
    Object.keys(MINI_TABS).forEach(function (t) {
      (MINI_TABS[t].sections || []).forEach(function (sec) { (sec.items || []).forEach(function (it) {
        var ss = it.sentences; if (!ss) return;
        (Array.isArray(ss) ? ss : [].concat(ss.office || [], ss.kids || [])).forEach(add);
      }); });
      (MINI_TABS[t].dialogue || []).forEach(add);
    });
    (window.MINI_FORMSENT || []).forEach(function (e) { if (e && !e.skip) add(e); });
    try { VERB_DATA.verbs.forEach(function (v) {
      var S = v && v.sentences; if (!S) return;
      Object.keys(S).forEach(function (c) { ['office', 'kids'].forEach(function (th) { ['simple', 'natural'].forEach(function (d) {
        var a = S[c] && S[c][th] && S[c][th][d]; if (Array.isArray(a)) a.forEach(add);
      }); }); });
    }); } catch (e) {}
    return (CORPUS = { list: list, byWord: byWord });
  }
  // an adjective form only counts before a noun: "Ik beleefde een vakantie" is the verb beleven, not "de beleefde klant"
  var NOT_NOUN = /^(een|de|het|van|in|op|aan|met|voor|naar|bij|uit|om|over|door|en|maar|of|want|dus|dat|die|dit|deze|er|niet|ook|al|nog|te|zo|heel|erg|ik|je|jij|hij|zij|ze|we|wij|u|hem|haar|ons|hun|mij|me)$/i;
  function locFor(nl, form, attr) {
    if (typeof locateWholeWord !== 'function') return null;
    var loc = locateWholeWord(nl, form);
    if (loc && attr && form === attr) {
      var next = nl.slice(loc.index + loc.length).match(/^\s+([\p{L}'’-]+)/u);
      if (!next || NOT_NOUN.test(next[1])) return null;
    }
    return loc;
  }
  function hasForm(nl, form, attr) { return !!locFor(substituteNames(nl), form, attr); }
  // sentences containing one of the forms: the word's own first, then the rest of the app (max 8)
  function sentencesWith(own, forms) {
    var out = [], seen = {};
    forms.forEach(function (fm) {
      own.forEach(function (s) { if (!seen[s.nl] && hasForm(s.nl, fm, forms.attr)) { seen[s.nl] = 1; out.push(s); } });
    });
    if (out.length < 8) {
      var C = corpus();
      forms.forEach(function (fm) {
        var last = String(fm).toLowerCase().split(/\s+/).pop();
        (C.byWord[last] || []).forEach(function (i) {
          var s = C.list[i];
          if (out.length < 8 && !seen[s.nl] && hasForm(s.nl, fm, forms.attr)) { seen[s.nl] = 1; out.push(s); }
        });
      });
    }
    return out;
  }
  // sentence html with the found form marked (the rest keeps the usual colours / word links)
  function markForm(nl, forms) {
    for (var i = 0; forms && i < forms.length; i++) {
      var loc = locFor(nl, forms[i], forms.attr);
      if (loc) return highlightSentence(nl.slice(0, loc.index)) + '<mark class="mp-hit">' + esc(nl.substr(loc.index, loc.length)) + '</mark>' +
        highlightSentence(nl.slice(loc.index + loc.length));
    }
    return highlightSentence(nl);
  }

  var lastForms = {};   // 'tab|rowId' -> forms of the last tapped cell (for 🔄 Next)
  function sentenceHtml(tabKey, rowId, forms) {
    var item = itemFor(tabKey, rowId);
    if (!item) return null;
    var own = (resolveMiniSentences(item) || []).filter(function (s) { return s && s.nl && s.nl !== '—'; });
    // sentences written for a specific form of this word (grammar/mini/ext/formsent_*.js) come first
    if (forms && forms.length) own = formSents(tabKey, item.nl).concat(own);
    var did = 'mpd_' + tabKey + '_' + rowId, rk = tabKey + '|' + rowId;
    lastForms[rk] = forms || null;
    var sents = own, missing = '';
    if (forms && forms.length) {
      var found = sentencesWith(own, forms);
      if (found.length) sents = found;
      else missing = '<div class="mp-miss">No example with <b>' + esc(forms[forms.length > 1 && forms[0].split(' ').length > 2 ? 1 : 0]) + '</b> yet · showing the word itself</div>';
    }
    if (!sents.length) return '<div class="mp-sent" id="' + did + '"><span class="no-example" style="padding:0">Nog geen voorbeeld.</span></div>';
    var k = rk + '|' + (forms ? forms.join('/') : '');
    if (sentIdx[k] === undefined) sentIdx[k] = 0;
    var n = sentIdx[k] % sents.length, s = sents[n];
    var nl = substituteNames(s.nl), en = substituteNames(s.en || '');
    return '<div class="mp-sent" id="' + did + '">' + missing + '<div class="sent-nl">' + markForm(nl, missing ? null : forms) + ' ' + speakBtnHtml(nl) + '</div>' +
      (en ? '<div class="mp-en">' + esc(en) + '</div>' : '') +
      (sents.length > 1 ? '<div class="mp-sbtns"><button type="button" class="sent-btn" onclick="MiniPlus.cycle(\'' + tabKey + '\',\'' + rowId + '\')">🔄 Next</button>' +
        '<span class="mp-idx">' + (n + 1) + '/' + sents.length + '</span></div>' : '') + '</div>';
  }

  function cycle(tabKey, rowId) {
    var rk = tabKey + '|' + rowId, forms = lastForms[rk];
    var k = rk + '|' + (forms ? forms.join('/') : '');
    sentIdx[k] = (sentIdx[k] || 0) + 1;
    var el = document.getElementById('mpd_' + tabKey + '_' + rowId);
    var html = sentenceHtml(tabKey, rowId, forms);
    if (el && html) el.outerHTML = html;
  }

  function presetsFor(cols) {
    var keys = cols.map(function (c) { return c.key; }), p = [];
    function ok(ks) { return ks.every(function (k) { return keys.indexOf(k) >= 0; }); }
    if (ok(['art'])) p.push({ label: 'de/het quiz', keys: ['art'] });
    if (ok(['art', 'pl'])) p.push({ label: 'Article + plural', keys: ['art', 'pl'] });
    if (ok(['comp', 'sup'])) p.push({ label: 'Vergelijken', keys: ['comp', 'sup'] });
    if (ok(['de', 'het', 'een'])) p.push({ label: 'de/het-vormen', keys: ['de', 'het', 'een'] });
    return p;
  }

  function renderCompact(tabKey) {
    var cfg = MINI_TABS[tabKey];
    var container = document.getElementById('mini-vocab-' + tabKey);
    if (!container) return;
    if (fps[tabKey]) { try { fps[tabKey].destroy(); } catch (e) {} fps[tabKey] = null; }
    container.innerHTML = '';

    if (cfg.wordOrderDemo) {
      var wo = cfg.wordOrderDemo, demo = document.createElement('div');
      demo.className = 'word-order-demo mp-wo';
      var mainHtml = wo.main.nl.map(function (w, i) { return i === wo.main.verbIdx ? '<span class="wo-verb">' + w + '</span>' : w; }).join(' ');
      var subHtml = wo.sub.nl.map(function (w, i) {
        if (i === wo.sub.verbIdx) return '<span class="wo-verb">' + w + '</span>';
        if (i === wo.sub.connIdx) return '<span class="wo-conn">' + w + '</span>';
        return w;
      }).join(' ');
      demo.innerHTML = 'Main clause: ' + mainHtml + '<br>With a subordinating connector: ' + subHtml + ' <span style="opacity:.7">(verb moves to the end)</span>';
      container.appendChild(demo);
    }

    var tc = tabColumns(cfg), cols = tc.cols, groups = tc.groups;
    // a column filled for fewer than a quarter of the words is mostly "—": drop it and show its few values
    // in the small line under the word instead (prepositions: "ptc. gewacht"; numbers: "pl. …")
    var itemsAll = allItems(cfg), minFill = Math.max(3, itemsAll.length * 0.25), dropped = [];
    cols = cols.filter(function (c) {
      var n = itemsAll.filter(function (x) { return has(cellsFor(x.item, groups)[c.key]); }).length;
      if (n >= minFill) return true;
      dropped.push(c); return false;
    });
    var SHORT = { pl: 'pl.', dim: 'dim.', part: 'ptc.', comp: 'comp.', sup: 'sup.', de: 'de', het: 'het', een: 'een', art: '', x: '' };
    var extraOf = function (it) {
      if (!dropped.length) return '';
      var c = cellsFor(it, groups);
      return dropped.map(function (d) { return has(c[d.key]) ? ((SHORT[d.key] != null ? SHORT[d.key] : d.label) + ' ' + c[d.key]).trim() : ''; })
        .filter(Boolean).join(' · ');
    };
    var enCol = !cols.length; // no form data: English becomes the (hideable) column
    if (enCol) cols = [{ key: 'en', label: 'English' }];
    var nounCols = cols.some(function (c) { return c.key === 'art'; });
    var multi = cfg.sections.length > 1;

    var host = document.createElement('div');
    host.className = 'mp-compact';
    container.appendChild(host);

    var fp = FormPractice.create({
      id: 'mini_' + tabKey,
      container: host,
      rowHeader: 'Woord',
      columns: cols,
      presets: presetsFor(cols),
      emptyText: 'No words',
      getRows: function () {
        return allItems(cfg).map(function (x) {
          var it = x.item, f = it.forms || {};
          var isNoun = f.pos === 'noun' && (f.art === 'de' || f.art === 'het');
          var word, badge = '', spoken = it.nl;
          if (isNoun && nounCols && groups.indexOf('noun') >= 0) {
            word = nounOf(it);              // article is the quiz column: don't give it away
            spoken = f.art + ' ' + word;
          } else {
            word = it.nl;
            if (isNoun && !ART_RE.test(it.nl)) { badge = artBadge(f.art); spoken = f.art + ' ' + it.nl; }
          }
          var cells = enCol ? { en: it.en } : cellsFor(it, groups);
          var sec = x.section;
          return {
            id: 's' + x.sIdx + '_' + x.idx,
            head: '<span class="mp-emoji">' + (it.emoji || '') + '</span>' + badge + esc(word) + ' ' + speakBtnHtml(spoken),
            sub: [enCol ? '' : it.en, it.relText || '', extraOf(it)].filter(Boolean).join('  ·  '),
            cells: cells,
            group: multi || sec.heading ? (sec.heading || '') + (sec.note ? ' <span class="th-note">— ' + sec.note + '</span>' : '') : undefined
          };
        });
      },
      onCellTap: function (rowId, colKey) {
        var row = itemFor(tabKey, rowId);
        return sentenceHtml(tabKey, rowId, row && colKey && colKey !== 'en' ? formsToFind(row, colKey, cellsFor(row, groups)[colKey]) : null);
      },
      onRowTap: function (rowId) { return sentenceHtml(tabKey, rowId); }
    });
    fps[tabKey] = fp;
    fp.render();

    if (cfg.dialogue && cfg.dialogue.length) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-action-btn mp-dlg-toggle';
      btn.textContent = '💬 Show dialogue';
      var dWrap = document.createElement('div');
      dWrap.className = 'dialogue';
      dWrap.style.display = 'none';
      cfg.dialogue.forEach(function (line, li) {
        var lineId = 'mini-dl-' + tabKey + '-' + li;
        var el = document.createElement('div');
        el.className = 'dialogue-line';
        el.id = lineId;
        el.onclick = function () { toggleDialogueLine(lineId); };
        var nl = substituteNames(line.nl);
        el.innerHTML = '<span class="dl-speaker">' + line.emoji + '</span><div class="dl-body"><div class="dl-name">' +
          substituteNames(line.name) + '</div><div class="dl-nl">' + highlightSentence(nl) + ' ' + speakBtnHtml(nl) +
          '</div><div class="dl-en" id="' + lineId + '_en">' + substituteNames(line.en) + '</div></div>';
        dWrap.appendChild(el);
      });
      btn.onclick = function () {
        var open = dWrap.style.display === 'none';
        dWrap.style.display = open ? '' : 'none';
        btn.textContent = open ? '💬 Hide dialogue' : '💬 Show dialogue';
      };
      container.appendChild(btn);
      container.appendChild(dWrap);
    }
  }

  // ── wrap renderMiniTab ──
  var origRender = window.renderMiniTab;
  function renderMiniTabPlus(tabKey) {
    var cfg = MINI_TABS[tabKey];
    if (!cfg) return origRender(tabKey);
    injectCss();
    if (mode() === 'compact' && window.FormPractice) {
      // let the original build (or keep) the vocab/exercise shell, but skip its cards
      MINI_TABS[tabKey] = { title: cfg.title, sections: [] };
      try { origRender(tabKey); } finally { MINI_TABS[tabKey] = cfg; }
      renderCompact(tabKey);
    } else {
      if (fps[tabKey]) { try { fps[tabKey].destroy(); } catch (e) {} fps[tabKey] = null; }
      origRender(tabKey);
      try { decorateFull(tabKey); } catch (e) { console.error('mini-plus forms line', tabKey, e); }
    }
  }
  window.renderMiniTab = renderMiniTabPlus;

  var renderedMode = null;
  function renderAll() {
    renderedMode = mode();
    Object.keys(MINI_TABS).forEach(function (k) {
      try { window.renderMiniTab(k); } catch (e) { console.error('mini-plus render', k, e); }
    });
  }

  document.addEventListener('app:viewmodechange', function () {
    if (mode() === renderedMode) return;
    renderAll();
  });
  // theme / difficulty / names changes already call refreshAllTabs → renderMiniTab (our wrapper);
  // this listener only keeps the remembered mode in sync.
  document.addEventListener('app:themechange', function () { renderedMode = mode(); });

  window.MiniPlus = {
    cycle: cycle,
    merge: mergeMiniExtensions,
    mergeAdditions: mergeMiniAdditions,
    renderAll: renderAll,
    tabColumns: function (tab) { return tabColumns(MINI_TABS[tab]); },
    markForm: markForm,
    sentencesWith: function (forms) { return sentencesWith([], forms); },
    instances: fps
  };

  mergeMiniAdditions();
  mergeMiniExtensions();
  renderAll();
})();
