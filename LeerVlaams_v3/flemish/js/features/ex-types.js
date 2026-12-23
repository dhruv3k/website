// ex-types.js: more exercise types for the Verbs and the 20 word tabs (loads after app-plus).
// A picker row in every exercise view: ✍️ Type (the original fill-in) · ✅ Choose · 🔍 Mistake · 🧩 Order · 🔀 Mix
// (localStorage 'leervlaams_extype'). Every type reuses the question the original generator picked
// (so group / search / filters still apply) and the app-plus history (Previous / Next) and score.
//   ✅ Choose: the sentence with a blank + its English; 4 options, "tap every option that fits".
//      An option counts as correct when it is the original word, an equivalent (je/jij, me/mij, same
//      English for word tabs), or when the filled-in sentence exists elsewhere in the app. Near-synonyms
//      (shared English word, ADJ_META synonyms) are never offered as wrong options.
//   🔍 Mistake: one word is replaced by a typical learner mistake (d/t, -te/-de, regularised irregular
//      verb, open/closed syllable spelling, wrong plural/diminutive). The wrong word must not be a word
//      the app knows (word index + every example sentence), so it can't be right in another context.
//   🧩 Order: put shuffled words in order. Exactly the example = ✅; another order is never marked ❌
//      (Dutch often allows a second order): it shows the example and does not count.
(function () {
  'use strict';
  if (typeof window.nextVerbExercise !== 'function') return;

  const LS = 'leervlaams_extype';
  const TYPES = [
    { k: 'type', label: '✍️ Type' },
    { k: 'choose', label: '✅ Choose' },
    { k: 'mistake', label: '🔍 Mistake' },
    { k: 'order', label: '🧩 Order' },
    { k: 'mix', label: '🔀 Mix' }
  ];
  let mode = (typeof loadJSON === 'function' && loadJSON(LS, 'type')) || 'type';
  if (!TYPES.some(t => t.k === mode)) mode = 'type';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const low = s => String(s || '').toLowerCase();
  const core = s => low(s).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sentKey = s => low(s).replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim();
  const subst = s => (typeof substituteNames === 'function' ? substituteNames(s) : s);

  // ───────────────────────── corpus: every known word and sentence ─────────────────────────
  let WORDS = null, SENTS = null;
  function corpus() {
    if (WORDS) return;
    WORDS = new Set(); SENTS = new Set();
    const addSent = nl => {
      if (!nl || nl === '—') return;
      const t = subst(nl);
      SENTS.add(sentKey(t));
      t.split(/\s+/).forEach(w => { const c = core(w); if (c) WORDS.add(c); });
    };
    try {
      VERB_DATA.verbs.forEach(v => {
        if (!v) return;
        WORDS.add(low(v.nl));
        const S = v.sentences || {};
        Object.keys(S).forEach(col => ['office', 'kids'].forEach(th => ['simple', 'natural'].forEach(d => {
          const a = S[col] && S[col][th] && S[col][th][d];
          if (Array.isArray(a)) a.forEach(s => s && addSent(s.nl));
        })));
        V_COLS.forEach(c => { let f; try { f = vGetForm(v, c.key); } catch (e) { return; }
          String(f || '').split(/[\s\/,]+/).forEach(w => { const x = core(w); if (x) WORDS.add(x); }); });
      });
    } catch (e) {}
    Object.keys(window.MINI_TABS || {}).forEach(tab => {
      const cfg = MINI_TABS[tab];
      (cfg.sections || []).forEach(sec => (sec.items || []).forEach(it => {
        String(it.nl || '').split(/[\s\/]+/).forEach(w => { const x = core(w); if (x) WORDS.add(x); });
        const f = it.forms || {};
        Object.keys(f).forEach(k => { if (typeof f[k] === 'string') f[k].split(/\s+/).forEach(w => { const x = core(w); if (x) WORDS.add(x); }); });
        resolveAll(it).forEach(s => addSent(s.nl));
      }));
      (cfg.dialogue || []).forEach(l => addSent(l.nl));
    });
    try { if (window.WordLinks) WordLinks.index().forEach((v, k) => { if (k.indexOf(' ') < 0) WORDS.add(k); }); } catch (e) {}
  }
  function resolveAll(it) {
    const s = it.sentences;
    if (!s) return [];
    if (Array.isArray(s)) return s;
    return [].concat(s.office || [], s.kids || []);
  }

  // ───────────────────────── typical mistakes ─────────────────────────
  const V = 'aeiou', KOF = 'tkfscp';   // 't kofschip (ch → c, x → s handled by last letter)
  const isCons = ch => !!ch && /[a-z]/.test(ch) && V.indexOf(ch) < 0;
  function stemOf(v) { let s = ''; try { s = String(vGetForm(v, 'ik_pres') || '').split(/\s+/)[0]; } catch (e) {} return core(s); }
  function weak(stem, past) {   // regular past / participle ending for a stem
    const last = stem.slice(-1);
    const hard = KOF.indexOf(last) >= 0 || /ch$/.test(stem);
    return past ? (hard ? 'te' : 'de') : (hard ? 't' : 'd');
  }
  // returns [{wrong, why}] for a (lowercase) word; ctx = {verb, col, item}
  function mistakesFor(w, ctx) {
    const out = [];
    const push = (wrong, why) => { if (wrong && wrong !== w && wrong.length > 1) out.push({ wrong, why }); };
    const v = ctx && ctx.verb;
    if (v) {
      const stem = stemOf(v), col = ctx.col || '';
      let past = '', part = '';
      try { past = core(String(vGetForm(v, 'ik_past')).split(/\s+/)[0]); part = core(String(vGetForm(v, 'participle')).split(/\s+/).pop()); } catch (e) {}
      if (stem && past && !/(te|de)$/.test(past) && (w === past || w === past + 'en' || w === core(String(vGetForm(v, 'rest_past')).split(/\s+/)[0])))
        push(stem + weak(stem, true) + (w === past ? '' : 'n'), v.nl + ' is irregular: past ' + past + ', ' + core(vGetForm(v, 'rest_past')) + '.');
      if (stem && part && w === part && /en$/.test(part) && !/[td]$/.test(stem) && !/^[aeiou]/.test(stem)) {
        const pre = /^(be|ge|ver|ont|her|er)/.test(v.nl) ? '' : 'ge';
        push(pre + stem + weak(stem, false), v.nl + ' is irregular: the participle is ' + part + '.');
      }
    }
    if (/dt$/.test(w)) { push(w.slice(0, -2) + 'd', 'd/t: the stem ends in -d and this person adds -t, so it is written -dt: ' + w + '.'); push(w.slice(0, -2) + 't', 'd/t: the stem ends in -d and this person adds -t, so it is written -dt: ' + w + '.'); }
    else if (/[^d]t$/.test(w) && w.length > 3) push(w.slice(0, -1) + 'd', 'd/t: this form ends in -t (' + w + '); listen to the stem, don’t write what you hear.');
    else if (/[^t]d$/.test(w) && w.length > 3) push(w.slice(0, -1) + 't', 'd/t: this form ends in -d (' + w + '): the stem itself ends in -d.');
    if (PAST().has(w) && /[^t]te(n?)$/.test(w) && w.length > 4) push(w.replace(/te(n?)$/, 'de$1'), 'Past tense: -te(n) after t, k, f, s, ch, p (’t kofschip); otherwise -de(n): ' + w + '.');
    if (PAST().has(w) && /[^d]de(n?)$/.test(w) && w.length > 4) push(w.replace(/de(n?)$/, 'te$1'), 'Past tense: -de(n) unless the stem ends in t, k, f, s, ch, p (’t kofschip): ' + w + '.');
    // open syllable written with a double vowel: lo-pen → loopen
    // only before a short ending (-e, -en, -er, -el …), and an e only in the first syllable (kle-ren, not kin-de-ren / ge-werkt)
    let m = w.match(/^(.*?[^aeiou]|)([aeou])([b-df-hj-np-tv-z])(e(?:n|r|re|ren|rs|l|ls|s|nd|nde)?)$/);
    if (m && !/[aeiou]$/.test(m[1]) && !(m[2] === 'e' && /[aeiouy]/.test(m[1]))) push(m[1] + m[2] + m[2] + m[3] + m[4], 'Spelling: a long vowel at the end of a syllable is written once: ' + w + ' (' + hyph(w) + ').');
    // short vowel: double consonant dropped: zit-ten → ziten
    m = w.match(/^(.*[^aeiou]|)([aeiou])([b-df-hj-np-tv-z])\3(e(?:n|r|re|ren|rs|l|ls|s|tje|tjes)?)$/);
    if (m) push(m[1] + m[2] + m[3] + m[4], 'Spelling: after a short vowel the consonant is doubled: ' + w + ' (' + hyph(w) + ').');
    const it = ctx && ctx.item, f = (it && it.forms) || {};
    if (f.pos === 'noun' && f.word) {
      const base = low(f.word), pl = low(f.pl || ''), dim = low(f.dim || '');
      if (pl && w === pl) {
        if (/s$/.test(pl) && !/en$/.test(pl)) push(base + 'en', 'The plural of ' + base + ' is ' + pl + '.');
        else push(base + 's', 'The plural of ' + base + ' is ' + pl + '.');
      }
      if (dim && w === dim) {
        const root = dim.replace(/(etje|tje|pje|kje|je)$/, '');
        ['je', 'tje', 'pje', 'etje'].forEach(sfx => { if (root + sfx !== dim) push(root + sfx, 'The diminutive of ' + base + ' is ' + dim + '.'); });
      }
    }
    return out;
  }
  function hyph(w) {   // rough syllables for the explanation: lo-pen, zit-ten
    return w.replace(/([aeiou]+)([b-df-hj-np-tv-z])(?=[aeiou])/g, '$1-$2').replace(/([b-df-hj-np-tv-z])\1/g, '$1-$1');
  }
  let PAST_SET = null;   // every simple-past form (werkte, liepen …): the -te/-de rule only applies to these
  function PAST() {
    if (PAST_SET) return PAST_SET;
    PAST_SET = new Set();
    try { VERB_DATA.verbs.forEach(v => { if (v) ['ik_past', 'rest_past'].forEach(k => { const f = core(String(vGetForm(v, k) || '').split(/\s+/)[0]); if (f) PAST_SET.add(f); }); }); } catch (e) {}
    return PAST_SET;
  }
  function goodMistakes(w, ctx) {
    corpus();
    return mistakesFor(w, ctx).filter(x => !WORDS.has(x.wrong));
  }

  // ───────────────────────── question sources ─────────────────────────
  // q = {key, sent (raw nl), en, answer (string in sentence), prompt, verb?, col?, item?, tab?}
  function itemFor(tab, word) {
    const secs = (MINI_TABS[tab] && MINI_TABS[tab].sections) || [];
    for (const s of secs) for (const it of s.items || []) if (typeof miniExerciseWord === 'function' && miniExerciseWord(it.nl) === word) return it;
    return null;
  }
  function source(key) {
    if (key === 'verbs') {
      let ex = null; try { ex = currentVerbExercise; } catch (e) {}
      if (!ex) return null;
      const v = VERB_DATA.verbs[ex.vi];
      return { key, sent: ex.sent.nl, en: ex.sent.en, answer: ex.form, verb: v, col: ex.col && ex.col.key,
        prompt: 'the correct form of <b>' + esc(v.nl) + '</b>' };
    }
    const tab = key.slice(5);
    let ex = null; try { ex = miniExerciseCurrent[tab]; } catch (e) {}
    if (!ex) return null;
    return { key, tab, sent: ex.sent.nl, en: ex.sent.en, answer: ex.word, item: itemFor(tab, ex.word),
      prompt: 'the Dutch word for <b>' + esc(ex.en) + '</b>' };
  }

  // ───────────────────────── builders (return html or null) ─────────────────────────
  const EQUIV = [['je', 'jij'], ['me', 'mij'], ['we', 'wij'], ['ze', 'zij'], ['ge', 'gij'], ["m'n", 'mijn'], ["z'n", 'zijn'], ["d'r", 'haar'], ['jou', 'je'], ['jouw', 'je'], ['zo’n', "zo'n"]];
  const equiv = (a, b) => EQUIV.some(p => (p[0] === a && p[1] === b) || (p[1] === a && p[0] === b));
  const enWords = s => low(s).replace(/\(.*?\)/g, ' ').split(/[^a-z']+/).filter(w => w.length > 2 && !/^(the|and|for|with|not|you|are|was|has|have|its|one|very)$/.test(w));

  function locate(text, ans) { return typeof locateWholeWord === 'function' ? locateWholeWord(text, ans) : null; }

  function head(q, label) {
    return '<div class="exercise-prompt">' + label + '</div>';
  }
  function postHtml(q, id, nl, enShown) {
    const en = enShown ? '' : subst(q.en || '');
    return '<div class="exercise-post xt-post" id="' + id + '_post">' +
      (en ? '<button class="translate-btn" id="' + id + '_en" data-en="' + esc(en) + '" data-showing="0" onclick="toggleTranslate(\'' + id + '\')">🦁 Translate to English</button>' : '') +
      (typeof speakBtnHtml === 'function' ? speakBtnHtml(nl) : '') + '</div>';
  }
  const linkify = t => (window.WordLinks && WordLinks.linkify ? WordLinks.linkify(t, false) : esc(t));

  function buildChoose(q, id) {
    const nl = subst(q.sent), loc = locate(nl, q.answer);
    if (!loc) return null;
    const ans = nl.substr(loc.index, loc.length), al = low(ans);
    const nWords = al.split(/\s+/).length;
    const fits = opt => {   // is this option right in this sentence?
      const o = low(opt);
      if (o === al || equiv(o, al)) return true;
      corpus();
      return SENTS.has(sentKey(nl.slice(0, loc.index) + opt + nl.slice(loc.index + loc.length)));
    };
    const cands = [];   // {text, ok}
    const seen = new Set([al]);
    const addC = (t, forceOk) => {
      const tl = low(t).trim();
      if (!tl || seen.has(tl) || tl.split(/\s+/).length !== nWords || /[\/…]/.test(tl)) return;
      seen.add(tl); cands.push({ text: t.trim(), ok: forceOk || fits(t) });
    };
    if (q.verb) {
      // forms that are also right for the same subject in another tense are never offered as "wrong"
      const ALT = { ik_pres: ['ik_past'], hij_pres: ['ik_past'], jij_pres: ['ik_past', 'ik_pres'],
        ik_past: ['ik_pres', 'jij_pres', 'hij_pres'], infinitive: ['rest_past'], rest_past: ['infinitive'],
        future: ['conditional'], conditional: ['future'], perfect: ['pluperfect'], pluperfect: ['perfect'],
        passive_pres: ['passive_past'], passive_past: ['passive_pres'] };
      let full = ''; try { full = low(String(vGetForm(q.verb, q.col)).replace(/!+$/, '')); } catch (e) {}
      const skip = new Set();
      if (full === al) (ALT[q.col] || []).forEach(k => { try { vExerciseTargets(vGetForm(q.verb, k), k).forEach(t => skip.add(low(t.replace(/!+$/, '')))); } catch (e) {} });
      if (q.col === 'jij_pres' || q.col === 'ik_pres' || q.col === 'hij_pres') { try { skip.add(low(vGetForm(q.verb, 'imperative')).replace(/!+$/, '')); } catch (e) {} }
      skip.forEach(x => seen.add(x));
      V_COLS.forEach(c => { let f; try { f = vGetForm(q.verb, c.key); } catch (e) { return; }
        if (f && f !== '—') vExerciseTargets(f, c.key).forEach(t => addC(t.replace(/!+$/, ''))); });
      goodMistakes(al, { verb: q.verb, col: q.col }).forEach(m => addC(m.wrong));
    } else {
      const tab = q.tab, it = q.item, aEn = enWords(it ? it.en : '');
      const syn = new Set();
      try { const meta = window.ADJ_META && it && ADJ_META[it.nl]; (meta && meta.syn || []).forEach(s => syn.add(low(s.nl))); } catch (e) {}
      const f = (it && it.forms) || {};
      // other forms of the same word (grammar): plural, diminutive, -e, comparative …
      // other forms of the same word, only where they can't fit: de bomen / een boompje would be right
      const prev = core((nl.slice(0, loc.index).trim().split(/\s+/).pop()) || '');
      const forms = [];
      if (f.pos === 'noun') {
        if (f.word) forms.push(f.word);
        if (f.pl && /^(een|het|dit|dat|elk|ieder)$/.test(prev)) forms.push(f.pl);
        if (f.dim && /^(de|deze|die)$/.test(prev)) forms.push(f.dim);
      } else if (f.pos === 'adj') {
        [f.de ? String(f.de).split(/\s+/)[1] : '', f.een ? String(f.een).split(/\s+/)[1] : ''].forEach(x => x && forms.push(x));
      }
      forms.forEach(x => addC(String(x).replace(/^(de|het)\s+/, '')));
      const pool = [];
      const secs = MINI_TABS[tab].sections;
      secs.forEach(sec => (sec.items || []).forEach(o => { if (o !== it) pool.push({ o, same: sec.items.indexOf(it) >= 0 }); }));
      shuffle(pool).sort((a, b) => b.same - a.same);
      for (const { o } of pool) {
        if (cands.filter(c => !c.ok).length >= 5) break;
        const w = miniExerciseWord(o.nl);
        if (!w || /[\/…(]/.test(w) || syn.has(low(w))) continue;
        const oEn = enWords(o.en);
        const sameEn = low(o.en).trim() === low(it ? it.en : '').trim();
        if (!sameEn && oEn.some(x => aEn.indexOf(x) >= 0)) continue;   // near-synonym: never a "wrong" option
        addC(w, sameEn);
      }
      goodMistakes(al, { item: it }).forEach(m => addC(m.wrong));
    }
    // je ↔ jij, mijn ↔ m'n …: an equivalent of a right option is right too
    cands.forEach(c => { if (!c.ok && cands.concat([{ text: ans, ok: true }]).some(o => o.ok && equiv(low(o.text), low(c.text)))) c.ok = true; });
    const wrong = shuffle(cands.filter(c => !c.ok)).slice(0, 3);
    if (wrong.length < 2) return null;
    const right = [{ text: ans, ok: true }].concat(cands.filter(c => c.ok).slice(0, 1));
    const opts = shuffle(right.concat(wrong));
    const blank = nl.slice(0, loc.index) + '▁'.repeat(Math.max(loc.length, 3)) + nl.slice(loc.index + loc.length);
    return '<div class="sent-card exercise-card xt-card" id="' + id + '_ex" data-xt="choose" data-full="' + esc(nl) + '">' +
      head(q, 'Choose ' + q.prompt + ' <span class="xt-hint">· tap every option that fits this sentence and its meaning</span>') +
      '<div class="sent-nl">' + blank.split('▁'.repeat(Math.max(loc.length, 3))).map(linkify).join('<span class="xt-blank">' + '▁'.repeat(Math.max(loc.length, 3)) + '</span>') + '</div>' +
      (q.en ? '<div class="xt-en">“' + esc(subst(q.en)) + '”</div>' : '') +
      '<div class="xt-opts">' + opts.map(o => '<button type="button" class="xt-opt" data-ok="' + (o.ok ? 1 : 0) + '">' + esc(o.text) + '</button>').join('') + '</div>' +
      '<div class="exercise-btn-row"><button type="button" class="sent-btn" data-xtact="check">Check</button></div>' +
      '<div class="exercise-feedback" id="' + id + '_feedback"></div>' + postHtml(q, id, nl, !!q.en) + '</div>';
  }

  function buildMistake(q, id) {
    const nl = subst(q.sent), toks = nl.split(/(\s+)/);
    const words = [];
    toks.forEach((t, i) => { if (!/^\s*$/.test(t)) words.push(i); });
    // the exercise word first (the last word of a multi-word answer: "heeft gewerkt" → gewerkt)
    const loc = locate(nl, q.answer);
    let order = words.slice();
    if (loc) {
      let pos = 0; const hit = [];
      toks.forEach((t, i) => { const s = pos, e = pos + t.length; pos = e; if (s < loc.index + loc.length && e > loc.index && !/^\s*$/.test(t)) hit.push(i); });
      order = hit.reverse().concat(shuffle(words.filter(i => hit.indexOf(i) < 0)));
    }
    let pick = null;
    for (const i of order) {
      const raw = toks[i], c = core(raw);
      if (c.length < 3 || (i > 0 && /^\p{Lu}/u.test(raw))) continue;   // skip names
      const own = loc && i === order[0];
      const ms = goodMistakes(c, own ? { verb: q.verb, col: q.col, item: q.item } : {});
      if (ms.length) { pick = { i, m: ms[Math.floor(Math.random() * ms.length)], c }; break; }
    }
    if (!pick) return null;
    const raw = toks[pick.i];
    const startCap = /^\p{Lu}/u.test(raw.replace(/^[^\p{L}]+/u, ''));
    let wrong = pick.m.wrong;
    if (startCap) wrong = wrong.charAt(0).toUpperCase() + wrong.slice(1);
    const lead = raw.match(/^[^\p{L}\p{N}]*/u)[0], trail = raw.match(/[^\p{L}\p{N}]*$/u)[0];
    const right = raw.slice(lead.length, raw.length - trail.length);
    let n = 0;
    const html = toks.map((t, i) => {
      if (/^\s*$/.test(t)) return t;
      const isBad = i === pick.i;
      const shown = isBad ? lead + wrong + trail : t;
      return '<button type="button" class="xt-w" data-bad="' + (isBad ? 1 : 0) + '" data-n="' + (n++) + '">' + esc(shown) + '</button>';
    }).join('');
    return '<div class="sent-card exercise-card xt-card" id="' + id + '_ex" data-xt="mistake" data-right="' + esc(right) + '" data-wrong="' + esc(wrong) +
      '" data-why="' + esc(pick.m.why) + '">' +
      head(q, '🔍 One word is spelled or formed wrongly. Tap it.') +
      '<div class="sent-nl xt-words">' + html + '</div>' +
      '<div class="exercise-feedback" id="' + id + '_feedback"></div>' + postHtml(q, id, nl) + '</div>';
  }

  function buildOrder(q, id) {
    const nl = subst(q.sent).trim();
    const m = nl.match(/^(.*?)([.!?]+)?$/);
    const body = m[1], end = m[2] || '';
    const words = body.split(/\s+/).filter(Boolean);
    if (words.length < 3 || words.length > 11 || /[,;:]/.test(body)) return null;
    let tiles = words.map((w, i) => ({ w, i }));
    for (let k = 0; k < 6; k++) { shuffle(tiles); if (tiles.some((t, j) => t.i !== j)) break; }
    return '<div class="sent-card exercise-card xt-card" id="' + id + '_ex" data-xt="order" data-sol="' + esc(words.join('\u0001')) + '" data-end="' + esc(end) + '">' +
      head(q, '🧩 Put the words in the right order') +
      (q.en ? '<div class="xt-en">“' + esc(subst(q.en)) + '”</div>' : '') +
      '<div class="xt-line" aria-label="Your sentence"><span class="xt-ph">Tap the words below…</span><span class="xt-end">' + esc(end) + '</span></div>' +
      '<div class="xt-pool">' + tiles.map(t => '<button type="button" class="xt-tile" data-w="' + esc(t.w) + '">' + esc(t.w) + '</button>').join('') + '</div>' +
      '<div class="exercise-btn-row"><button type="button" class="sent-btn" data-xtact="check">Check</button>' +
      '<button type="button" class="sent-btn" data-xtact="reset">↺ Start over</button></div>' +
      '<div class="exercise-feedback" id="' + id + '_feedback"></div>' + postHtml(q, id, nl, !!q.en) + '</div>';
  }

  const BUILD = { choose: buildChoose, mistake: buildMistake, order: buildOrder };

  // ───────────────────────── wrap the generators ─────────────────────────
  function cardEl(key) { return key === 'verbs' ? document.getElementById('verb-exercise-card') : document.getElementById('mini-exercise-card-' + key.slice(5)); }
  function histItem(key) { try { const c = ExHistory.get(key); return c && c.pos >= 0 ? c.items[c.pos] : null; } catch (e) { return null; } }
  function remember(key) { const it = histItem(key), el = cardEl(key); if (it && el) it.html = el.innerHTML; }

  function regenerate(key) {   // draw another question and drop the one it replaces from the history
    const c = (() => { try { return ExHistory.get(key); } catch (e) { return null; } })();
    if (key === 'verbs') origVerb(); else origMini(key.slice(5));
    if (c && c.items.length > 1 && c.pos === c.items.length - 1) { c.items.splice(c.pos - 1, 1); c.pos--; }
  }
  function upgrade(key) {
    if (mode === 'type') return;
    if (mode !== 'mix') {
      for (let tries = 0; tries < 8; tries++) {
        const q = source(key), el = cardEl(key);
        if (!q || !el) return;
        const id = key === 'verbs' ? 'verb_xt' : 'mini_xt_' + key.slice(5);
        let html = null;
        try { html = BUILD[mode](q, id); } catch (e) { console.error('ex-types', mode, e); }
        if (html) { el.innerHTML = html; el.firstElementChild.dataset.exkey = key; remember(key); return; }
        regenerate(key);
      }
    }
    const q = source(key), el = cardEl(key);
    if (!q || !el) return;
    const order = mode === 'mix' ? shuffle(['choose', 'mistake', 'order', 'type']) : [mode];
    const id = key === 'verbs' ? 'verb_xt' : 'mini_xt_' + key.slice(5);
    for (const t of order) {
      if (t === 'type') return;        // keep the fill-in card
      let html = null;
      try { html = BUILD[t](q, id); } catch (e) { console.error('ex-types', t, e); }
      if (html) {
        el.innerHTML = html;
        el.firstElementChild.dataset.exkey = key;
        remember(key);
        return;
      }
    }
    // the chosen type can't be made from this sentence: keep the fill-in, say so softly
    const p = el.querySelector('.exercise-prompt');
    if (p && mode !== 'mix') { p.insertAdjacentHTML('beforeend', ' <span class="xt-hint">(' + TYPES.find(t => t.k === mode).label + ' not possible here)</span>'); remember(key); }
  }

  const origVerb = window.nextVerbExercise;
  window.nextVerbExercise = function () { const r = origVerb.apply(this, arguments); upgrade('verbs'); return r; };
  const origMini = window.nextMiniExercise;
  if (typeof origMini === 'function') {
    window.nextMiniExercise = function (tab) { const r = origMini.apply(this, arguments); upgrade('mini:' + tab); return r; };
  }

  // ───────────────────────── answering ─────────────────────────
  // tells a listener (the 20-question tests) about every answer: correct true / false, or null = not scored
  function told(key, correct) { try { document.dispatchEvent(new CustomEvent('xt:answer', { detail: { key, correct } })); } catch (e) {} }
  function score(key, correct) {
    told(key, correct);
    const it = histItem(key);
    if (it) {
      if (it.answered) return;
      it.answered = true; it.correct = correct;
      if (typeof it.updater === 'function') it.updater(correct);
    }
    try { if (correct) playCorrectSound(); else playIncorrectSound(); } catch (e) {}
  }
  function feedback(card, cls, html) {
    const fb = card.querySelector('.exercise-feedback');
    if (fb) { fb.innerHTML = html; fb.className = 'exercise-feedback ' + cls; }
    const post = card.querySelector('.exercise-post');
    if (post) post.classList.add('show');
    card.classList.add('xt-done');
  }

  document.addEventListener('click', e => {
    const card = e.target.closest && e.target.closest('.xt-card');
    if (!card) return;
    const key = card.dataset.exkey, xt = card.dataset.xt;
    const done = card.classList.contains('xt-done');
    const b = e.target.closest('button');
    if (!b || b.classList.contains('translate-btn') || b.classList.contains('speak-btn')) return;

    if (xt === 'choose') {
      if (b.classList.contains('xt-opt') && !done) b.classList.toggle('sel');
      else if (b.dataset.xtact === 'check' && !done) {
        const opts = [...card.querySelectorAll('.xt-opt')];
        if (!opts.some(o => o.classList.contains('sel'))) { feedback0(card, 'Tap one or more options first.'); return; }
        let ok = true;
        opts.forEach(o => {
          const good = o.dataset.ok === '1', sel = o.classList.contains('sel');
          o.classList.add(good ? 'good' : (sel ? 'bad' : 'off'));
          if (good && !sel) o.classList.add('missed');
          if (good !== sel) ok = false;
        });
        const nGood = opts.filter(o => o.dataset.ok === '1').length;
        card.querySelector('.sent-nl').innerHTML = linkify(card.dataset.full);
        feedback(card, ok ? 'ok' : 'bad', ok ? '✅ Correct!' + (nGood > 1 ? ' Both fit here.' : '')
          : '❌ Not quite. ' + (nGood > 1 ? 'The green ones all fit.' : 'The green one fits.'));
        score(key, ok);
      }
    } else if (xt === 'mistake') {
      if (b.classList.contains('xt-w') && !done) {
        const ok = b.dataset.bad === '1';
        const bad = card.querySelector('.xt-w[data-bad="1"]');
        if (!ok) b.classList.add('xt-miss');
        bad.classList.add('xt-wrongword');
        bad.innerHTML = '<s>' + esc(bad.textContent) + '</s> <b>' + esc(card.dataset.right) + '</b>';
        feedback(card, ok ? 'ok' : 'bad', (ok ? '✅ Found it! ' : '❌ The wrong word was <b>' + esc(card.dataset.wrong) + '</b>. ') +
          '<div class="xt-why">' + esc(card.dataset.why) + '</div>');
        score(key, ok);
      }
    } else if (xt === 'order') {
      const line = card.querySelector('.xt-line'), pool = card.querySelector('.xt-pool'), endEl = line.querySelector('.xt-end');
      if (b.classList.contains('xt-tile') && !done) {
        if (b.parentElement === pool) line.insertBefore(b, endEl); else pool.appendChild(b);
        const ph = line.querySelector('.xt-ph'); if (ph) ph.style.display = line.querySelector('.xt-tile') ? 'none' : '';
      } else if (b.dataset.xtact === 'reset' && !done) {
        [...line.querySelectorAll('.xt-tile')].forEach(t => pool.appendChild(t));
        const ph = line.querySelector('.xt-ph'); if (ph) ph.style.display = '';
      } else if (b.dataset.xtact === 'check' && !done) {
        if (pool.querySelector('.xt-tile')) { feedback0(card, 'Use all the words first.'); return; }
        const mine = [...line.querySelectorAll('.xt-tile')].map(t => t.dataset.w);
        const sol = card.dataset.sol.split('\u0001');
        const ok = mine.join(' ') === sol.join(' ');
        const loose = !ok && low(mine.join(' ')) === low(sol.join(' '));
        if (ok || loose) {
          feedback(card, 'ok', '✅ Correct!');
          score(key, true);
        } else {
          feedback(card, 'neutral', '🤔 That’s not the order of the example. Dutch sometimes allows another order, so this one doesn’t count against you. Compare:' +
            '<div class="xt-sol">' + esc(sol.join(' ') + card.dataset.end) + '</div>');
          const it = histItem(key); if (it) it.answered = true;   // no score either way
          told(key, null);
        }
      }
    }
    remember(key);
  });
  function feedback0(card, msg) {
    const fb = card.querySelector('.exercise-feedback');
    if (fb) { fb.textContent = msg; fb.className = 'exercise-feedback'; }
  }

  // ───────────────────────── picker row ─────────────────────────
  function rowHtml(key) {
    return '<div class="xt-row" data-xtrow="' + esc(key) + '"><label class="dd-field"><span class="dd-k">Question type</span>' +
      '<select class="dd-select xt-select" aria-label="Exercise type">' +
      TYPES.map(t => '<option value="' + t.k + '"' + (t.k === mode ? ' selected' : '') + '>' + t.label + '</option>').join('') +
      '</select></label></div>';
  }
  function addRow(key) {
    const view = key === 'verbs' ? document.getElementById('verb-exercise-view') : document.getElementById('mini-exercise-' + key.slice(5));
    if (!view || view.querySelector('.xt-row')) return;
    view.insertAdjacentHTML('afterbegin', rowHtml(key));
  }
  function addRows() {
    addRow('verbs');
    Object.keys(window.MINI_TABS || {}).forEach(t => addRow('mini:' + t));
  }
  document.addEventListener('change', e => {
    const b = e.target;
    if (!b.classList || !b.classList.contains('xt-select') || !TYPES.some(t => t.k === b.value)) return;
    mode = b.value;
    try { saveJSON(LS, mode); } catch (x) {}
    document.querySelectorAll('.xt-select').forEach(x => { x.value = mode; });
    const key = b.closest('[data-xtrow]').dataset.xtrow;
    if (key === 'verbs') window.nextVerbExercise(); else window.nextMiniExercise(key.slice(5));
  });
  // mini exercise views are created inside renderMiniTab: add the row after every render
  const origRender = window.renderMiniTab;
  if (typeof origRender === 'function') {
    window.renderMiniTab = function (tab) { const r = origRender.apply(this, arguments); addRow('mini:' + tab); return r; };
  }
  addRows();

  // ───────────────────────── styles ─────────────────────────
  const st = document.createElement('style');
  st.id = 'ex-types-style';
  st.textContent = `
    .xt-row { display: flex; align-items: center; gap: 8px; margin: 0 auto 10px; max-width: 560px; }
    .xt-row .dd-k { display: inline !important; }
    .xt-lbl { font-size: .72rem; font-weight: 600; color: var(--text2, #5b6477); }
    .xt-seg { display: inline-flex; flex-wrap: wrap; gap: 2px; padding: 3px; border-radius: 12px; background: var(--surface2, #eef1f5); border: 1px solid var(--border, #e3e7ee); }
    .xt-seg-btn { border: 0; background: none; color: var(--text2, #5b6477); font: 600 .8rem Inter, system-ui, sans-serif; padding: 6px 10px; border-radius: 9px; cursor: pointer; }
    .xt-seg-btn.on { background: var(--surface, #fff); color: var(--text, #1d2433); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
    .xt-hint { font-weight: 400; color: var(--text2, #5b6477); font-size: .85em; }
    .xt-en { font-style: italic; color: var(--text2, #5b6477); margin: 4px 0 10px; font-size: .9rem; }
    .xt-blank { color: var(--accent, #4f7cff); }
    .xt-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 10px 0; }
    .xt-opt, .xt-tile, .xt-w { font: 600 .95rem Inter, system-ui, sans-serif; color: var(--text, #1d2433); background: var(--surface, #fff);
      border: 1.5px solid var(--border2, #d5dbe5); border-radius: 10px; padding: 9px 10px; cursor: pointer; }
    .xt-opt.sel { border-color: var(--accent, #4f7cff); background: color-mix(in srgb, var(--accent, #4f7cff) 12%, var(--surface, #fff)); }
    .xt-opt.good { border-color: #16a34a; background: color-mix(in srgb, #16a34a 14%, var(--surface, #fff)); }
    .xt-opt.good.missed { border-style: dashed; }
    .xt-opt.bad { border-color: #dc2626; background: color-mix(in srgb, #dc2626 12%, var(--surface, #fff)); text-decoration: line-through; }
    .xt-opt.off { opacity: .55; }
    .xt-words { line-height: 2.3; }
    .xt-w { padding: 3px 7px; margin: 0 1px; font-weight: 500; font-size: 1.02rem; border-color: transparent; background: var(--surface2, #eef1f5); }
    .xt-w:hover { border-color: var(--accent, #4f7cff); }
    .xt-done .xt-w { cursor: default; }
    .xt-w.xt-miss { border-color: #dc2626; }
    .xt-w.xt-wrongword { border-color: #16a34a; background: color-mix(in srgb, #16a34a 12%, var(--surface, #fff)); }
    .xt-w s { color: #dc2626; opacity: .8; }
    .xt-why { margin-top: 6px; font-weight: 400; font-size: .86rem; color: var(--text2, #5b6477); }
    .xt-line { min-height: 48px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding: 8px; border-radius: 12px;
      border: 1.5px dashed var(--border2, #d5dbe5); margin: 6px 0 10px; }
    .xt-ph { color: var(--text2, #5b6477); font-size: .85rem; }
    .xt-end { font-weight: 700; margin-left: -2px; }
    .xt-pool { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; min-height: 40px; }
    .xt-tile { padding: 6px 10px; font-weight: 500; }
    .xt-line .xt-tile { background: color-mix(in srgb, var(--accent, #4f7cff) 10%, var(--surface, #fff)); border-color: var(--accent, #4f7cff); }
    .xt-sol { margin-top: 6px; font-weight: 600; }
    .exercise-feedback.neutral { color: var(--text, #1d2433); }
    .xt-post.show { display: flex; }
    @media (max-width: 520px) { .xt-seg-btn { padding: 6px 7px; font-size: .74rem; } }
  `;
  document.head.appendChild(st);

  window.ExTypes = { get mode() { return mode; }, set(m) { mode = m; }, mistakesFor: (w, ctx) => goodMistakes(w, ctx || {}), build: BUILD, source, corpus: () => (corpus(), { words: WORDS.size, sents: SENTS.size }) };
})();
