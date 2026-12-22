(function () {
  'use strict';
  if (!window.MINI_TABS || typeof window.renderMiniTab !== 'function') return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sec(heading, note, items, flag) { return { heading: heading, note: note || '', items: items, _pair: flag === 'pair', _grid: flag === 'grid' }; }
  var API = {};

  // item refs: 'nl' or 'nl@Section' or 'nl@Section#en' (a tab can have the same word in several roles)
  function index(baseSections) {
    var all = [];
    baseSections.forEach(function (s) { (s.items || []).forEach(function (it) { all.push({ it: it, sec: s.heading || '' }); }); });
    function find(ref) {
      var m = /^(.*?)(?:@([^#]*))?(?:#(.*))?$/.exec(ref);
      var nl = m[1], sc = m[2], en = m[3];
      for (var i = 0; i < all.length; i++) {
        var x = all[i];
        if (x.it.nl === nl && (!sc || x.sec === sc) && (!en || x.it.en === en)) return x.it;
      }
      return null;
    }
    // spec [[heading, note, [refs], flag]] → sections; unused items are appended under their base heading.
    // A null heading with flag 'pair' builds it from the words: "in ↔ uit".
    function grouped(spec, restTitle, joiner) {
      var used = new Set(), out = [];
      spec.forEach(function (g) {
        var items = [];
        g[2].forEach(function (ref) { var it = find(ref); if (it && !used.has(it)) { used.add(it); items.push(it); } });
        var h = g[0] != null ? g[0] : items.map(function (it) { return it.nl; }).join(g[4] || joiner || ' · ');
        if (items.length) out.push(sec(h, g[1], items, g[3]));
      });
      baseSections.forEach(function (s) {
        var rest = (s.items || []).filter(function (it) { return !used.has(it); });
        if (rest.length) out.push(sec(s.heading ? (restTitle ? restTitle + ': ' : '') + s.heading : (restTitle || 'Other'), s.heading ? s.note : '', rest));
      });
      return out;
    }
    return { all: all, find: find, grouped: grouped };
  }
  function badge(it, t) {
    if (t) { it.relHtml = '<span class="ms-tag ms-t-' + String(t).toLowerCase().replace(/[^a-z0-9]/g, '') + '">' + esc(t) + '</span>'; it.relText = '[' + t + ']'; }
    else { delete it.relHtml; delete it.relText; }
  }

  // ══════════════════════════ Adjectives ══════════════════════════
  (function () {
  var TAB = 'adjectives';
  var cfg = MINI_TABS[TAB];
  var META = window.ADJ_META || {};
  if (!cfg) return;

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

  function meta(it) { return META[it.nl] || null; }
  function words(list) { return (list || []).filter(function (w) { return w && w.nl; }); }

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
        out.push(sec(group[0].nl + joiner + group.slice(1).map(function (g) { return g.nl; }).join(' / '), '', group, 'pair'));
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

  API[TAB] = mount(TAB, cfg, MODES, build, { pairModes: ['opp', 'syn'] });
  })();

  // ══════════════════════════ Pronouns ══════════════════════════
  // Item refs: 'nl' or 'nl@Section' or 'nl@Section#en' (the tab has the same word in several roles).
  (function () {
  var TAB = 'pronouns';
  var cfg = MINI_TABS[TAB];
  if (!cfg) return;
  var MODES = [
    { k: 'type', label: 'Type' },
    { k: 'person', label: '👤 Person' },
    { k: 'gender', label: '⚧ Gender' },
    { k: 'sen', label: 'Some · Every · No' }
  ];
  var TYPE_ORDER = ['Subject', 'Object', 'Possessive', 'Possessive on its own', 'Reflexive', '-self (emphatic)',
    'Indefinite', 'Demonstrative', 'Question pronouns', 'Relative pronouns', 'er-words'];
  var typeSections = cfg.sections.slice().sort(function (a, b) {
    var ia = TYPE_ORDER.indexOf(a.heading), ib = TYPE_ORDER.indexOf(b.heading);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  var IX = index(typeSections), all = IX.all, find = IX.find, grouped = IX.grouped;
  var ROLE = { 'Subject': 'subject', 'Object': 'object', 'Possessive': 'possessive', 'Possessive on its own': 'mine / yours',
    'Reflexive': 'reflexive', '-self (emphatic)': '-self' };
  var roleOf = new Map();
  all.forEach(function (x) { if (ROLE[x.sec]) roleOf.set(x.it, ROLE[x.sec]); });

  var PERSON = [
    ['1st person · I', 'ik', ['ik', 'me / mij', 'mijn', "m'n", 'de mijne / het mijne', 'van mij', 'me@Reflexive', 'mezelf']],
    ['2nd person · you (informal)', 'jij / je; in Flanders also ge / gij', ['je / jij', 'ge / gij', 'je / jou', 'jouw / je', 'de jouwe / het jouwe', 'van jou', 'je@Reflexive', 'jezelf']],
    ['2nd person · you (polite)', 'u: verb like hij (u bent, u hebt)', ['u', 'u (object)', 'uw', 'de uwe / het uwe', 'zich (u)', 'uzelf']],
    ['3rd person · he', 'also for de-words: de tafel → hij', ['hij', 'hem', 'zijn@Possessive', "z'n", 'de zijne / het zijne', 'zich@Reflexive', 'zichzelf']],
    ['3rd person · she', '', ['zij@Subject#she', 'ze@Subject', 'haar@Object', 'haar@Possessive', 'de hare / het hare']],
    ['3rd person · it', 'het-words; after a preposition: er + preposition', ['het@Subject', 'er']],
    ['1st person plural · we', '', ['wij / we', 'ons@Object', 'ons / onze', 'de onze / het onze', 'ons@Reflexive', 'onszelf']],
    ['2nd person plural · you all', 'jullie is subject, object and possessive', ['jullie@Subject', 'jullie@Object', 'jullie@Possessive', 'je (jullie)']],
    ['3rd person plural · they', '', ['zij@Subject#they', 'ze / hen / hun', 'hun@Possessive', 'de hunne / het hunne']],
    ['Everyone · each other', 'same form for every person', ['men', 'elkaar', 'mekaar', 'zelf']]
  ];
  var GENDER = [
    ['♂ Masculine · he', 'hij / hem also stand for de-words: de stoel → hij', ['hij', 'hem', 'zijn@Possessive', "z'n", 'de zijne / het zijne', 'zich@Reflexive', 'zichzelf']],
    ['♀ Feminine · she', 'zij / ze / haar', ['zij@Subject#she', 'ze@Subject', 'haar@Object', 'haar@Possessive', 'de hare / het hare']],
    ['de-words (common gender)', 'deze / die / dezelfde go with de-words and all plurals', ['deze', 'die@Demonstrative', 'die (relative)', 'dezelfde', 'degene die']],
    ['⚪ Neuter · it (het-words)', 'dit / dat / hetzelfde go with het-words', ['het@Subject', 'dit', 'dat@Demonstrative', 'dat (relative)', 'hetzelfde', 'er']],
    ['👥 Plural · they', 'no gender in the plural', ['zij@Subject#they', 'ze / hen / hun', 'hun@Possessive', 'de hunne / het hunne', 'sommigen', 'anderen', 'allebei']],
    ['No gender · I, you, we', 'the same for men and women', ['ik', 'me / mij', 'mijn', "m'n", 'de mijne / het mijne', 'je / jij', 'ge / gij', 'je / jou', 'jouw / je', 'de jouwe / het jouwe',
      'u', 'u (object)', 'uw', 'de uwe / het uwe', 'wij / we', 'ons@Object', 'ons / onze', 'de onze / het onze', 'jullie@Subject', 'jullie@Object', 'jullie@Possessive',
      'van mij', 'van jou', 'me@Reflexive', 'je@Reflexive', 'ons@Reflexive', 'je (jullie)', 'zich (u)', 'mezelf', 'jezelf', 'onszelf', 'uzelf',
      'men', 'elkaar', 'mekaar', 'zelf']]
  ];
  var SEN_COLS = ['some', 'every', 'no', 'any'];
  var SEN = [
    ['Person · -one / -body', 'someone · everyone · no one · anyone', ['iemand', 'iedereen', 'niemand', 'wie dan ook'], 'grid'],
    ['Thing', 'something · everything · nothing · anything', ['iets', 'alles', 'niets', 'wat dan ook'], 'grid'],
    ['Place · -where', 'somewhere · everywhere · nowhere · anywhere', ['ergens', 'overal', 'nergens', 'waar dan ook'], 'grid'],
    ['Time', 'ever · always · never · any time', ['ooit', 'altijd', 'nooit', 'wanneer dan ook'], 'grid'],
    ['Way · -how', 'somehow · every way · in no way · anyhow', ['op de een of andere manier', 'op elke manier', 'op geen enkele manier', 'hoe dan ook'], 'grid'],
    ['… else', 'someone else · somewhere else …', ['iemand anders', 'iets anders', 'ergens anders', 'nergens anders']],
    ['More some / all / none words', '', ['niks', 'soms', 'elke keer', 'zoiets', 'alle / allemaal', 'allebei', 'sommigen', 'anderen']]
  ];
  var senCol = new Map();
  SEN.forEach(function (g) { if (g[3] === 'grid') g[2].forEach(function (ref, i) { var it = find(ref); if (it) senCol.set(it, SEN_COLS[i]); }); });
  senCol.set(find('niks'), 'no'); senCol.set(find('soms'), 'some'); senCol.set(find('elke keer'), 'every');
  senCol.set(find('alle / allemaal'), 'every'); senCol.set(find('allebei'), 'every'); senCol.set(find('sommigen'), 'some');
  senCol.set(find('iemand anders'), 'some'); senCol.set(find('iets anders'), 'some'); senCol.set(find('ergens anders'), 'some');
  senCol.set(find('nergens anders'), 'no'); senCol.delete(null);

  function build(mode) {
    if (mode === 'person') return grouped(PERSON, 'Other');
    if (mode === 'gender') return grouped(GENDER, 'Other');
    if (mode === 'sen') return grouped(SEN, '');
    return typeSections.slice();
  }
  function tags(mode) {
    all.forEach(function (x) {
      var it = x.it, t = mode === 'person' || mode === 'gender' ? roleOf.get(it) : mode === 'sen' ? senCol.get(it) : null;
      badge(it, t);
    });
  }
  API[TAB] = mount(TAB, cfg, MODES, build, { onApply: tags, gridCols: SEN_COLS });
  })();

  // ══════════════════════════ Prepositions ══════════════════════════
  (function () {
  var TAB = 'prepositions';
  var cfg = MINI_TABS[TAB];
  if (!cfg) return;
  var MODES = [
    { k: 'meaning', label: 'Meaning' },
    { k: 'word', label: '🔤 By preposition' },
    { k: 'pairs', label: '↔ ≈ Pairs' },
    { k: 'type', label: 'Original' }
  ];
  var baseSections = cfg.sections.slice();
  var IX = index(baseSections), all = IX.all, find = IX.find, grouped = IX.grouped;

  // [heading, note, refs, badge]
  var MEANING = [
    ['📍 Place', 'where something is', ['in', 'op', 'aan', 'bij', 'naast', 'voor@Place', 'achter', 'onder', 'boven', 'tussen', 'tegenover',
      'binnen', 'buiten', 'bovenop', 'onderaan', 'midden in', 'achterin', 'rondom', 'in de buurt van'], 'place'],
    ['➡️ Direction & movement', 'where something goes', ['naar', 'van', 'uit', 'door@Direction', 'over', 'langs', 'rond', 'tegen', 'vanuit',
      'voorbij', 'richting', 'naartoe', 'terug naar'], 'direction'],
    ['🕒 Time', 'when and how long', ['om', 'voor@Time', 'na', 'tijdens', 'vanaf', 'tot', 'sinds', 'tot en met', 'over een uur', 'geleden',
      'binnen een week', 'gedurende', 'in de loop van', 'na afloop van'], 'time'],
    ['🛠️ Means & manner', 'how, with what', ['met', 'zonder', 'door@Manner', 'via', 'per', 'met behulp van', 'door middel van',
      'aan de hand van', 'op basis van'], 'means'],
    ['💡 Cause & reason', 'why', ['dankzij', 'wegens', 'vanwege', 'omwille van', 'ondanks', 'naar aanleiding van', 'in verband met'], 'reason'],
    ['🗣️ Point of view & comparison', '', ['volgens', 'namens', 'wat betreft', 'qua', 'in plaats van', 'in tegenstelling tot', 'behalve'], 'view'],
    ['🏠 Expressions: where', 'fixed: learn them as one chunk', ['op kantoor', 'op het werk', 'aan het werk', 'op school', 'aan tafel',
      'bij iemand thuis', 'in de stad', 'op straat', 'om de hoek'], 'expression'],
    ['🚲 Expressions: going & travelling', '', ['naar huis', 'naar bed', 'op weg naar', 'op vakantie', 'met de fiets', 'met de trein',
      'te voet', 'in de file'], 'expression'],
    ['📅 Expressions: when', '', ['op tijd', 'in het weekend', 'in het begin', 'op het einde'], 'expression']
  ];
  var VERBS = 'Verbs + Preposition';
  var kind = new Map();
  MEANING.forEach(function (g) { g[2].forEach(function (r) { var it = find(r); if (it) kind.set(it, g[3]); }); });
  all.forEach(function (x) {
    if (kind.has(x.it)) return;
    kind.set(x.it, x.sec === VERBS ? 'verb +' : x.sec === 'Fixed Expressions' ? 'expression' : x.sec === 'Time' ? 'time' :
      x.sec === 'Place' ? 'place' : x.sec === 'Direction' ? 'direction' : x.sec === 'Manner' ? 'means' : '');
  });

  // 🔤 one box per preposition with every use of it (place / time / expressions / verbs)
  function byWord() {
    var core = {}, order = [];
    all.forEach(function (x) {
      var w = x.it.nl.toLowerCase();
      if (x.sec !== VERBS && x.sec !== 'Fixed Expressions' && /^[a-z]+$/.test(w) && !core[w]) { core[w] = []; order.push(w); }
    });
    var other = [];
    all.forEach(function (x) {
      var words = x.it.nl.toLowerCase().split(/\s+/), key = null;
      if (x.sec === VERBS) key = words[words.length - 1];
      else for (var i = 0; i < words.length; i++) if (core[words[i]]) { key = words[i]; break; }
      if (key && core[key]) core[key].push(x.it); else other.push(x.it);
    });
    var big = [], small = [];
    order.forEach(function (w) {
      var items = core[w];
      // the plain preposition(s) first, then expressions, then verbs
      items.sort(function (a, b) { return rank(a, w) - rank(b, w); });
      if (items.length > 1) {
        var mains = items.filter(function (it) { return it.nl.toLowerCase() === w; }).map(function (it) { return it.en; });
        big.push(sec(w + (mains.length ? ' — ' + mains.join(' / ') : ''), '', items, 'pair'));
      } else small = small.concat(items);
    });
    big.sort(function (a, b) { return b.items.length - a.items.length; });
    var out = big;
    if (small.length) out.push(sec('Other prepositions', 'used in one way only', small));
    if (other.length) out.push(sec('Other expressions', '', other));
    return out;
  }
  function rank(it, w) {
    var k = kind.get(it);
    return it.nl.toLowerCase() === w ? 0 : k === 'verb +' ? 3 : k === 'expression' ? 2 : 1;
  }

  // [null → heading from the words, note, refs, 'pair', joiner]
  var PAIRS = [
    [null, 'place', ['in', 'uit'], 'pair', ' ↔ '],
    [null, 'place', ['binnen', 'buiten'], 'pair', ' ↔ '],
    [null, 'place', ['boven', 'onder'], 'pair', ' ↔ '],
    [null, 'place', ['bovenop', 'onderaan'], 'pair', ' ↔ '],
    [null, 'place', ['voor@Place', 'achter'], 'pair', ' ↔ '],
    [null, 'direction', ['naar', 'van'], 'pair', ' ↔ '],
    [null, 'time', ['voor@Time', 'na'], 'pair', ' ↔ '],
    [null, 'time', ['vanaf', 'tot'], 'pair', ' ↔ '],
    [null, 'time', ['in het begin', 'op het einde'], 'pair', ' ↔ '],
    [null, 'means', ['met', 'zonder'], 'pair', ' ↔ '],
    [null, 'reason', ['dankzij', 'ondanks'], 'pair', ' ↔ '],
    [null, 'verbs', ['beginnen met', 'stoppen met'], 'pair', ' ↔ '],
    [null, 'same meaning', ['wegens', 'vanwege', 'omwille van'], 'pair', ' ≈ '],
    [null, 'same meaning', ['tijdens', 'gedurende'], 'pair', ' ≈ '],
    [null, 'same meaning', ['rond', 'rondom'], 'pair', ' ≈ '],
    [null, 'same meaning', ['met behulp van', 'door middel van', 'door@Manner', 'via'], 'pair', ' ≈ '],
    [null, 'same meaning', ['naar', 'richting'], 'pair', ' ≈ '],
    [null, 'same meaning', ['wat betreft', 'qua'], 'pair', ' ≈ '],
    [null, 'same meaning', ['op kantoor', 'op het werk', 'aan het werk'], 'pair', ' ≈ '],
    [null, 'look-alikes', ['in', 'op', 'aan'], 'pair', ' · '],
    [null, 'look-alikes', ['van', 'vanaf', 'vanuit', 'uit'], 'pair', ' · '],
    [null, 'look-alikes', ['sinds', 'vanaf'], 'pair', ' · '],
    [null, 'look-alikes', ['over', 'over een uur', 'geleden'], 'pair', ' · ']
  ];
  // a word can sit in two pair boxes (naar ↔ van, naar ≈ richting): build these without the "used" rule
  function pairs() {
    var used = new Set(), out = [];
    PAIRS.forEach(function (g) {
      var items = g[2].map(find).filter(Boolean);
      if (items.length < 2) return;
      items.forEach(function (it) { used.add(it); });
      out.push(sec(items.map(function (it) { return it.nl; }).join(g[4]), g[1], items, 'pair'));
    });
    var rest = all.filter(function (x) { return !used.has(x.it) && x.sec !== VERBS; }).map(function (x) { return x.it; });
    if (rest.length) out.push(sec('No pair', '', rest));
    var verbs = all.filter(function (x) { return !used.has(x.it) && x.sec === VERBS; }).map(function (x) { return x.it; });
    if (verbs.length) out.push(sec(VERBS, '', verbs));
    return out;
  }

  function build(mode) {
    if (mode === 'meaning') return grouped(MEANING.map(function (g) { return [g[0], g[1], g[2]]; }), '');
    if (mode === 'word') return byWord();
    if (mode === 'pairs') return pairs();
    return baseSections.slice();
  }
  function tags(mode) { all.forEach(function (x) { badge(x.it, mode === 'word' || mode === 'pairs' ? kind.get(x.it) : null); }); }
  API[TAB] = mount(TAB, cfg, MODES, build, { onApply: tags, pairModes: ['word', 'pairs'] });
  })();

  // ══════════════════════════ Nouns ══════════════════════════
  // Uses item.forms (MINI_EXT / MINI_ADD): art, word, pl, dim, level (A1 | A2).
  (function () {
  var TAB = 'nouns';
  var cfg = MINI_TABS[TAB];
  if (!cfg) return;
  var MODES = [
    { k: 'theme', label: 'Theme' },
    { k: 'az', label: 'A–Z' },
    { k: 'art', label: 'de / het' },
    { k: 'level', label: 'Level' },
    { k: 'plural', label: 'Plural' },
    { k: 'dim', label: 'Diminutive' }
  ];
  var baseSections = cfg.sections.slice();
  var all = [];
  baseSections.forEach(function (s) { (s.items || []).forEach(function (it) { all.push(it); }); });
  function F(it) { return it.forms || {}; }
  function word(it) { return String(F(it).word || it.nl.replace(/^(de|het)\s+/i, '')); }
  function art(it) { var a = F(it).art || (/^(de|het)\s/i.exec(it.nl) || [])[1]; return a ? a.toLowerCase() : ''; }
  function az(list) { return list.slice().sort(function (a, b) { return word(a).localeCompare(word(b), 'nl', { sensitivity: 'base' }); }); }
  function bucket(keyOf, order, notes) {
    var g = {};
    all.forEach(function (it) { var k = keyOf(it); (g[k] = g[k] || []).push(it); });
    var keys = order ? order.filter(function (k) { return g[k]; }) : Object.keys(g).sort(function (a, b) { return a.localeCompare(b, 'nl'); });
    return keys.map(function (k) { return sec(k, (notes && notes[k]) || '', az(g[k])); });
  }

  function pluralType(it) {
    var w = word(it).toLowerCase(), p = F(it).pl;
    if (!p) return 'No plural';
    p = String(p).toLowerCase();
    if (/'s$/.test(p)) return "-'s";
    if (p === w + 's') return '-s';
    if (p === w + 'en' || p === w + 'n') return '-en';
    if (/eren$/.test(p) && p.indexOf(w) === 0) return '-eren';
    if (p === w + 'ën') return '-ën';
    if (/en$/.test(p)) {
      var stem = p.slice(0, -2);
      if (stem === w + w.slice(-1)) return '-en: double consonant';
      if (/[fs]$/.test(w) && stem.slice(0, -1) === w.slice(0, -1) && /[vz]$/.test(stem)) return '-en: f → v, s → z';
      if (/(aa|ee|oo|uu)/.test(w) && stem.length === w.length - 1) return '-en: long vowel, one letter';
    }
    return 'Irregular';
  }
  var PL_ORDER = ['-en', '-en: double consonant', '-en: long vowel, one letter', '-en: f → v, s → z', '-s', "-'s", '-ën', '-eren', 'Irregular', 'No plural'];
  var PL_NOTE = {
    '-en': 'most nouns: boek → boeken', '-en: double consonant': 'short vowel: bus → bussen, les → lessen',
    '-en: long vowel, one letter': 'boot → boten, jaar → jaren', '-en: f → v, s → z': 'brief → brieven, huis → huizen',
    '-s': 'mostly after -el, -er, -em, -en, -je and loanwords: tafel → tafels', "-'s": 'after a, i, o, u, y: auto → auto\'s',
    '-ën': 'after -ee / -ie: idee → ideeën, knie → knieën', '-eren': 'kind → kinderen, ei → eieren',
    'Irregular': 'stad → steden, museum → musea …', 'No plural': 'uncountable, or already plural (de kleren)'
  };
  function dimType(it) {
    var d = F(it).dim;
    if (!d) return 'No diminutive';
    d = String(d).toLowerCase();
    return /etje$/.test(d) ? '-etje' : /pje$/.test(d) ? '-pje' : /kje$/.test(d) ? '-kje' : /tje$/.test(d) ? '-tje' : /je$/.test(d) ? '-je' : 'Other';
  }
  var DIM_ORDER = ['-je', '-tje', '-pje', '-etje', '-kje', 'Other', 'No diminutive'];
  var DIM_NOTE = {
    '-je': 'most nouns: boek → boekje', '-tje': 'after a vowel or -l, -n, -r, -w: auto → autootje, deur → deurtje',
    '-pje': 'after -m: boom → boompje', '-etje': 'short vowel + l, m, n, r, ng: bal → balletje, ding → dingetje',
    '-kje': 'after -ing (unstressed): koning → koninkje', 'No diminutive': 'not usual for this word'
  };

  function build(mode) {
    if (mode === 'az') return bucket(function (it) { return word(it).charAt(0).toUpperCase(); });
    if (mode === 'art') return bucket(function (it) { return art(it) === 'het' ? 'het-words' : art(it) === 'de' ? 'de-words' : 'Other'; },
      ['de-words', 'het-words', 'Other'], { 'de-words': 'about 2 in 3 nouns; all plurals take de', 'het-words': 'all diminutives (-je) are het-words' });
    if (mode === 'level') return bucket(function (it) { return F(it).level || 'Level not set'; }, ['A1', 'A2', 'B1', 'Level not set'],
      { A1: 'first words: learn these first', A2: 'next step' });
    if (mode === 'plural') return bucket(pluralType, PL_ORDER, PL_NOTE);
    if (mode === 'dim') return bucket(dimType, DIM_ORDER, DIM_NOTE);
    return themes();
  }
  // Theme: merge the old small sections into the new ones, logical order, A1 before A2
  var MERGE = { 'Body': 'Body & Health', 'Transport': 'Transport & Travel', 'Office': 'Work & Office', 'Work & Jobs': 'Work & Office' };
  var THEME_ORDER = ['People & Family', 'Home', 'Things at home', 'Food & Drink', 'Clothes', 'Body & Health', 'Shopping & Money',
    'Town & Places', 'Transport & Travel', 'Nature & Weather', 'Animals', 'Time & Calendar', 'Work & Office', 'School & Learning',
    'Free Time & Hobbies', 'Phone & Computer', 'Ideas & Feelings'];
  var DIM_RULE = (baseSections[0] && baseSections[0].note) || '';
  function themes() {
    var g = {}, order = [];
    baseSections.forEach(function (s) {
      var h = MERGE[s.heading] || s.heading;
      if (!g[h]) { g[h] = []; order.push(h); }
      g[h] = g[h].concat(s.items || []);
    });
    order.sort(function (a, b) {
      var ia = THEME_ORDER.indexOf(a), ib = THEME_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    var lv = function (it) { return F(it).level === 'A1' ? 0 : F(it).level === 'A2' ? 1 : 2; };
    return order.map(function (h, i) {
      var items = g[h].map(function (it, k) { return [it, k]; })
        .sort(function (x, y) { return lv(x[0]) - lv(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
      return sec(h, i === 0 ? DIM_RULE : '', items);
    });
  }
  function tags() { all.forEach(function (it) { var l = F(it).level; badge(it, l ? l : null); }); }
  API[TAB] = mount(TAB, cfg, MODES, build, { onApply: tags, allItems: function () { return all; },
    filters: [{ k: 'plural', label: 'Plural', values: PL_ORDER, notes: PL_NOTE, of: pluralType }] });
  })();

  // ══════════════════════════ Determiners ══════════════════════════
  (function () {
  var TAB = 'determiners';
  var cfg = MINI_TABS[TAB];
  if (!cfg) return;
  var MODES = [
    { k: 'meaning', label: 'Meaning' },
    { k: 'scale', label: '📊 Amount scale' },
    { k: 'dehet', label: 'de / het' },
    { k: 'count', label: 'Countable?' },
    { k: 'pairs', label: '↔ ≈ Pairs' },
    { k: 'type', label: 'Original' }
  ];
  var baseSections = cfg.sections.slice();
  var IX = index(baseSections), all = IX.all, find = IX.find, grouped = IX.grouped;
  var MEANING = [
    ['📌 the · a · this · that', 'de-words: de / deze / die · het-words: het / dit / dat', ['de', 'het', 'een', 'deze / dit', 'die / dat']],
    ['💯 All · every · none', 'the whole group, each one, or zero', ['alle', 'al de / al het', 'heel / hele', 'elk / elke', 'ieder / iedere', 'beide',
      'geen', 'geen enkele', 'geen van beide']],
    ['🔢 A lot · a little', 'how much or how many', ['veel', 'weinig', 'meer', 'minder', 'de meeste / het meeste', 'te veel', 'zoveel', 'genoeg',
      'een heleboel', 'heel wat', 'een hoop', "massa's", 'tal van', 'talloze', 'nogal wat', 'een beetje', 'wat', 'de helft van', 'evenveel', 'hoeveel']],
    ['🧮 Some · a few · several', 'part of a group', ['sommige', 'enkele', 'een paar', 'een aantal', 'meerdere', 'verschillende', 'een of andere / een of ander', 'een stuk of', 'bepaalde', 'nog een']],
    ['🔁 Same · other · own', '', ['zelfde', 'dezelfde / hetzelfde', 'andere / ander', 'eigen']],
    ['🎨 Which · what kind · such', '', ['welk / welke', "zo'n", 'zulk / zulke', 'dergelijke / dergelijk', 'allerlei', 'wat een']]
  ];
  var SCALE = [
    ['⬆️ Too much', 'more than you want', ['te veel'], 'pair'],
    ['100% · all', 'every one of them', ['alle', 'al de / al het', 'heel / hele', 'elk / elke', 'ieder / iedere', 'beide'], 'pair'],
    ['Most', '', ['de meeste / het meeste'], 'pair'],
    ['Half', '', ['de helft van'], 'pair'],
    ['A lot', '', ['veel', 'een heleboel', 'heel wat', 'zoveel', 'een hoop', "massa's", 'tal van', 'talloze', 'nogal wat'], 'pair'],
    ['Enough', 'just right', ['genoeg'], 'pair'],
    ['Several', '', ['meerdere', 'verschillende', 'een aantal', 'een stuk of'], 'pair'],
    ['Some · a few', '', ['sommige', 'enkele', 'een paar'], 'pair'],
    ['A little · few', '', ['een beetje', 'wat', 'weinig'], 'pair'],
    ['0% · none', '', ['geen', 'geen enkele', 'geen van beide'], 'pair'],
    ['Comparing & asking', 'never change', ['meer', 'minder', 'evenveel', 'nog een', 'hoeveel'], 'pair']
  ];
  var DEHET = [
    ['Changes with de / het', 'de-words and plurals take the long form: elke dag · elk jaar', ['de', 'het', 'deze / dit', 'die / dat', 'dergelijke / dergelijk', 'elk / elke', 'ieder / iedere', 'welk / welke', 'zulk / zulke',
      'heel / hele', 'andere / ander', 'geen enkele', 'een of andere / een of ander', 'dezelfde / hetzelfde', 'zelfde', 'de meeste / het meeste', 'al de / al het']],
    ['Only with plural nouns', 'always -e: sommige mensen, beide kinderen', ['alle', 'beide', 'sommige', 'enkele', 'meerdere', 'verschillende', 'bepaalde', 'tal van', 'talloze', 'een stuk of', 'geen van beide']],
    ['Only with singular nouns', 'een: een tafel, een huis', ['een', 'nog een']],
    ['Never changes', 'same word for de, het and plural', ['geen', 'veel', 'weinig', 'meer', 'minder', 'genoeg', 'te veel', 'zoveel', 'een paar', 'een aantal',
      'een heleboel', 'heel wat', 'allerlei', 'eigen', "zo'n", 'wat een', 'een beetje', 'wat', 'een hoop', "massa's", 'nogal wat', 'de helft van', 'evenveel', 'hoeveel']]
  ];
  var COUNT = [
    ['🍎 Countable · singular', 'one thing you can count: een appel, elke dag', ['een', 'nog een', 'elk / elke', 'ieder / iedere', 'geen enkele', "zo'n",
      'heel / hele', 'een of andere / een of ander']],
    ['🍎🍎 Countable · plural only', 'more than one: sommige mensen, een paar minuten', ['sommige', 'enkele', 'meerdere', 'verschillende', 'beide', 'een paar',
      'een aantal', 'tal van', 'talloze', 'een stuk of', 'geen van beide', 'bepaalde']],
    ['💧 Uncountable only', 'things you measure, not count: water, geld, tijd', ['een beetje', 'wat']],
    ['🍎🍎 + 💧 Plurals and uncountables', 'veel boeken · veel water — no separate much / many in Dutch', ['veel', 'weinig', 'meer', 'minder', 'genoeg', 'te veel',
      'zoveel', 'evenveel', 'hoeveel', 'de meeste / het meeste', 'een hoop', "massa's", 'een heleboel', 'heel wat', 'nogal wat', 'de helft van',
      'allerlei', 'alle', 'al de / al het', 'geen', 'zulk / zulke']]
  ];
  var PAIRS = [
    [['veel', 'weinig'], ' ↔ ', 'opposites'],
    [['meer', 'minder'], ' ↔ ', 'opposites'],
    [['alle', 'geen'], ' ↔ ', 'opposites'],
    [['genoeg', 'te veel'], ' ↔ ', 'opposites'],
    [['zelfde', 'andere / ander'], ' ↔ ', 'opposites'],
    [['elk / elke', 'ieder / iedere'], ' ≈ ', 'same meaning: ieder is a bit more formal'],
    [['sommige', 'enkele', 'een paar'], ' ≈ ', 'a few'],
    [['een heleboel', 'heel wat', 'veel'], ' ≈ ', 'a lot'],
    [['meerdere', 'verschillende', 'een aantal'], ' ≈ ', 'several'],
    [['alle', 'al de / al het'], ' ≈ ', 'all (al de: Flemish speech)'],
    [['geen', 'geen enkele'], ' → ', 'geen enkele is stronger: not a single'],
    [["zo'n", 'zulk / zulke'], ' · ', "zo'n + singular · zulke + plural / uncountable"],
    [['zelfde', 'dezelfde / hetzelfde'], ' · ', 'with the article: dezelfde (de) · hetzelfde (het)'],
    [['allerlei', 'verschillende'], ' ≈ ', 'all kinds of'],
    [['welk / welke', 'wat een'], ' · ', 'question ↔ exclamation'],
    [['de', 'het'], ' · ', 'de-words · het-words (all plurals: de)'],
    [['deze / dit', 'die / dat'], ' ↔ ', 'this (here) ↔ that (there)'],
    [['een', 'de'], ' → ', 'a (new) → the (known)'],
    [['een beetje', 'een hoop'], ' ↔ ', 'opposites'],
    [['een hoop', "massa's", 'tal van', 'talloze'], ' ≈ ', 'loads: informal → formal'],
    [['zo\'n', 'dergelijke / dergelijk'], ' ≈ ', 'such (dergelijke: more formal)'],
    [['meer', 'evenveel'], ' · ', 'more · as much'],
    [['geen', 'geen van beide'], ' · ', 'none · neither of the two']
  ];
  function pairs() {
    var used = new Set(), out = [];
    PAIRS.forEach(function (g) {
      var items = g[0].map(find).filter(Boolean);
      if (items.length < 2) return;
      items.forEach(function (it) { used.add(it); });
      out.push(sec(items.map(function (it) { return it.nl; }).join(g[1]), g[2], items, 'pair'));
    });
    var rest = all.filter(function (x) { return !used.has(x.it); }).map(function (x) { return x.it; });
    if (rest.length) out.push(sec('Other', '', rest));
    return out;
  }
  function build(mode) {
    if (mode === 'meaning') return grouped(MEANING, 'More');
    if (mode === 'scale') return grouped(SCALE, 'Not about amount');
    if (mode === 'dehet') return grouped(DEHET, 'More');
    if (mode === 'count') return grouped(COUNT, 'Any noun');
    if (mode === 'pairs') return pairs();
    return baseSections.slice();
  }
  API[TAB] = mount(TAB, cfg, MODES, build, { pairModes: ['pairs', 'scale'] });
  })();

  // ══════════════════════════ shared: bar, layouts, persistence ══════════════════════════
  function mount(TAB, cfg, MODES, build, opts) {
    var KEY = 'leervlaams_arrange_' + TAB;
    function load() { try { var v = JSON.parse(localStorage.getItem(KEY)); return MODES.some(function (m) { return m.k === v; }) ? v : MODES[0].k; } catch (e) { return MODES[0].k; } }
    function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
    var current = load();
    // optional chip filters: opts.filters = [{ k, label, values: [..], of: item → value }], multi-select per filter
    var FILTERS = opts.filters || [], FKEY = KEY + '_filter';
    var fsel = (function () { try { return JSON.parse(localStorage.getItem(FKEY)) || {}; } catch (e) { return {}; } })();
    function passes(it) {
      return FILTERS.every(function (f) { var v = fsel[f.k]; return !v || !v.length || v.indexOf(f.of(it)) >= 0; });
    }
    function apply() {
      if (opts.onApply) opts.onApply(current);
      cfg.sections = build(current).map(function (s) {
        return FILTERS.length ? Object.assign({}, s, { items: (s.items || []).filter(passes) }) : s;
      }).filter(function (s) { return s.items && s.items.length; });
    }
    apply();

    function barHtml() {
      return '<div class="ms-bar"><span class="ms-lbl">Arrange by</span><div class="ms-seg">' +
        MODES.map(function (m) {
          return '<button type="button" class="ms-btn' + (m.k === current ? ' on' : '') + '" data-ms-tab="' + TAB + '" data-ms="' + m.k + '">' + m.label + '</button>';
        }).join('') + '</div>' + filtersHtml() + '</div>';
    }
    function filtersHtml() {
      return FILTERS.map(function (f) {
        var sel = fsel[f.k] || [], n = {};
        (opts.allItems ? opts.allItems() : []).forEach(function (it) { var v = f.of(it); n[v] = (n[v] || 0) + 1; });
        return '<div class="ms-frow"><span class="ms-lbl">' + esc(f.label) + '</span>' +
          '<button type="button" class="cat-btn ms-fchip' + (sel.length ? '' : ' sel') + '" data-msf-tab="' + TAB + '" data-msf="' + f.k + '" data-v="">All</button>' +
          f.values.filter(function (v) { return n[v]; }).map(function (v) {
            return '<button type="button" class="cat-btn ms-fchip' + (sel.indexOf(v) >= 0 ? ' sel' : '') + '" data-msf-tab="' + TAB + '" data-msf="' + f.k +
              '" data-v="' + esc(v) + '"' + (f.notes && f.notes[v] ? ' title="' + esc(f.notes[v]) + '"' : '') + '>' + esc(v) + ' <span class="ms-n">' + n[v] + '</span></button>';
          }).join('') + '</div>';
      }).join('');
    }
    function toggleFilter(k, v) {
      var sel = (fsel[k] || []).slice();
      if (!v) sel = [];
      else if (sel.indexOf(v) >= 0) sel.splice(sel.indexOf(v), 1);
      else sel.push(v);
      fsel[k] = sel;
      try { localStorage.setItem(FKEY, JSON.stringify(fsel)); } catch (e) {}
      apply(); window.renderMiniTab(TAB);
    }
    function isCompact(container) { return !!container.querySelector('.mp-compact'); }
    function headerOf(grid) {
      var h = grid.previousElementSibling;
      return h && h.classList.contains('conn-type-header') ? h : null;
    }

    function pairLayout(container) {
      // full view: put each pair/cluster (header + its card grid) in a box, boxes side by side
      var grids = container.querySelectorAll(':scope > .card-grid');
      var wrap = null;
      cfg.sections.forEach(function (s, i) {
        var grid = grids[i];
        if (!grid) return;
        var hdr = headerOf(grid);
        if (!s._pair) { wrap = null; return; }
        if (!wrap) { wrap = document.createElement('div'); wrap.className = 'ms-pairs'; grid.parentNode.insertBefore(wrap, hdr || grid); }
        var box = document.createElement('div');
        box.className = 'ms-pair' + (s.items.length > 4 ? ' ms-wide' : '');
        if (hdr) { hdr.style.marginTop = '0'; box.appendChild(hdr); }
        box.appendChild(grid);
        wrap.appendChild(box);
      });
    }

    function gridLayout(container) {
      // full view: 4-column some/every/no/any table, one row per section
      var grids = container.querySelectorAll(':scope > .card-grid');
      var first = true;
      cfg.sections.forEach(function (s, i) {
        var grid = grids[i];
        if (!grid || !s._grid) return;
        grid.classList.add('ms-grid4');
        if (first && opts.gridCols) {
          first = false;
          var hdr = headerOf(grid) || grid;
          hdr.insertAdjacentHTML('beforebegin', '<div class="ms-grid4 ms-colhead">' + opts.gridCols.map(function (c) {
            return '<div class="ms-tag ms-t-' + c + '">' + c + '</div>';
          }).join('') + '</div>');
        }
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
        var pairs = (opts.pairModes || []).indexOf(current) >= 0;
        container.classList.toggle('ms-mode-pairs', pairs);
        if (!isCompact(container)) {
          if (pairs) pairLayout(container);
          if (cfg.sections.some(function (s) { return s._grid; })) gridLayout(container);
        }
      } catch (e) { console.error('mini-sort', TAB, e); }
      return r;
    };

    function arrange(mode) {
      if (!MODES.some(function (m) { return m.k === mode; })) return;
      current = mode; save(mode); apply();
      window.renderMiniTab(TAB);
    }
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('.ms-btn[data-ms-tab="' + TAB + '"]');
      if (b) arrange(b.getAttribute('data-ms'));
      var c = e.target && e.target.closest && e.target.closest('.ms-fchip[data-msf-tab="' + TAB + '"]');
      if (c) toggleFilter(c.getAttribute('data-msf'), c.getAttribute('data-v'));
    });
    window.renderMiniTab(TAB);
    return { arrange: arrange, filter: toggleFilter, modes: MODES.map(function (m) { return m.k; }), get mode() { return current; }, build: build };
  }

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
    '.ms-pair.ms-wide{grid-column:1/-1}',
    '.ms-pair .card-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}',
    '.ms-tag{display:inline-block;font-size:.68rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;padding:2px 8px;border-radius:999px;background:var(--surface3,#e9edf3);color:var(--text2,#4b5566)}',
    '.ms-t-some{background:#e0edff;color:#1d4ed8}.ms-t-every{background:#dcfce7;color:#15803d}.ms-t-no{background:#fee2e2;color:#b91c1c}.ms-t-any{background:#f3e8ff;color:#7e22ce}',
    'html[data-ui="dark"] .ms-t-some{background:#16304a;color:#9fd0ff}html[data-ui="dark"] .ms-t-every{background:#123322;color:#86efac}html[data-ui="dark"] .ms-t-no{background:#3b1717;color:#fca5a5}html[data-ui="dark"] .ms-t-any{background:#2e1a47;color:#d8b4fe}',
    '.ms-t-place{background:#e0edff;color:#1d4ed8}.ms-t-direction{background:#fef3c7;color:#b45309}.ms-t-time{background:#dcfce7;color:#15803d}.ms-t-means{background:#e0f2fe;color:#0369a1}.ms-t-reason{background:#fee2e2;color:#b91c1c}.ms-t-view{background:#f3e8ff;color:#7e22ce}.ms-t-expression{background:#fce7f3;color:#be185d}.ms-t-verb{background:#e2e8f0;color:#334155}',
    'html[data-ui="dark"] .ms-t-place{background:#16304a;color:#9fd0ff}html[data-ui="dark"] .ms-t-direction{background:#3b2a10;color:#fcd34d}html[data-ui="dark"] .ms-t-time{background:#123322;color:#86efac}html[data-ui="dark"] .ms-t-means{background:#0c2d3f;color:#7dd3fc}html[data-ui="dark"] .ms-t-reason{background:#3b1717;color:#fca5a5}html[data-ui="dark"] .ms-t-view{background:#2e1a47;color:#d8b4fe}html[data-ui="dark"] .ms-t-expression{background:#3f1530;color:#f9a8d4}html[data-ui="dark"] .ms-t-verb{background:#273042;color:#cbd5e1}',
    '.ms-t-a1{background:#dcfce7;color:#15803d}.ms-t-a2{background:#fef3c7;color:#b45309}.ms-t-b1{background:#fee2e2;color:#b91c1c}',
    'html[data-ui="dark"] .ms-t-a1{background:#123322;color:#86efac}html[data-ui="dark"] .ms-t-a2{background:#3b2a10;color:#fcd34d}',
    '.ms-frow{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding-top:8px;margin-top:2px;border-top:1px dashed var(--border,#e2e8f0)}',
    '.ms-frow .ms-fchip{margin:0}.ms-n{opacity:.6;font-weight:500;font-size:.85em}',
    '.ms-grid4{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}',
    '.ms-grid4>*{min-width:0;overflow-wrap:anywhere}',
    '.ms-colhead{gap:12px;margin:4px 0 -2px;text-align:center}.ms-colhead .ms-tag{font-size:.78rem;padding:5px 0}',
    '@media (max-width:600px){.ms-pairs{grid-template-columns:1fr}.ms-lbl{min-width:0}.ms-grid4{grid-template-columns:repeat(2,minmax(0,1fr))!important}.ms-colhead{display:none!important}}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(st);

  window.MiniSort = API;
})();
