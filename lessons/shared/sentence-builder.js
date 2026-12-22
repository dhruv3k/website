// ═══════════════════════════════════════════════════
// LeerVlaams — 🧩 Sentence builder (word order practice)
//
// Episode data (sentences.js):
//   window.SENTENCES = [{
//     chunks: ["Ik", "wil", "zo graag", "gaan kijken"],  // correct order; multi-word chunks keep
//                                                       // the focus on word ORDER, not articles
//     verbs:  [1, 3],          // indexes of verb chunks (finite verb first) → highlighted
//     en:     "I really want to go and look.",
//     rule:   "modal",         // key of RULES below
//     note:   "Optional sentence-specific tip.",
//     alt:    [[...], ...]     // optional other correct orders (as chunk index arrays)
//   }, ...]
// ═══════════════════════════════════════════════════
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const RULES = {
    v2: { name: 'Verb in 2nd place', tip: 'In a main clause the conjugated verb is always the 2nd element. Subject first is the normal order: <b>Victor</b> <span class="v">is</span> blij.' },
    inversion: { name: 'Inversion', tip: 'If the sentence starts with something other than the subject (a time, place, “dan”, “toen”…), the verb stays 2nd and the subject moves <i>after</i> it: <b>Dan</b> <span class="v">gaan</span> <b>we</b> kijken.' },
    subclause: { name: 'Verb to the end', tip: 'After <b>omdat, dat, als, terwijl, wanneer, toen, hoewel, of, wie/waar (relative)</b> all verbs go to the END of that clause: …omdat het niet <span class="v">regent</span>.' },
    modal: { name: 'Modal + infinitive', tip: 'With <b>willen, kunnen, moeten, mogen, gaan, zullen</b> the conjugated verb is 2nd and the infinitive goes to the end: Ik <span class="v">wil</span> het olifantje <span class="v">zien</span>.' },
    perfect: { name: 'Perfect tense', tip: '<b>hebben/zijn</b> takes 2nd place, the past participle goes to the end: We <span class="v">zijn</span> naar de dierentuin <span class="v">gegaan</span>.' },
    question: { name: 'Questions', tip: 'Yes/no question: verb FIRST (<span class="v">Gaan</span> we kijken?). With a question word, the question word is first and the verb 2nd (Waar <span class="v">is</span> het olifantje?).' },
    separable: { name: 'Separable verb', tip: 'Verbs like <b>opletten, opdrogen, aankomen</b> split in a main clause: the prefix goes to the end: Je <span class="v">let</span> goed <span class="v">op</span>.' },
    negation: { name: 'Niet / geen', tip: '<b>niet</b> usually comes late in the clause, before the part it negates; <b>geen</b> replaces “een” / no article: Ze worden <b>niet</b> nat. · Ik heb <b>geen</b> ijsje.' },
    imperative: { name: 'Imperative', tip: 'A command starts with the verb stem: <span class="v">Luister</span> maar! · <span class="v">Kijk</span> eens!' }
  };

  let list = [], idx = 0, picked = [], pool = [], done = false, score = 0, tried = 0;
  // history[pos] = { picked, pool, done, ok } for every sentence position visited in `list`
  let history = [], maxIdx = 0;

  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function sentenceText(s, order) {
    const txt = (order || s.chunks.map((_, i) => i)).map(i => s.chunks[i]).join(' ');
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  }
  function endPunct(s) { return s.en && s.en.trim().endsWith('?') ? '?' : '.'; }

  function coloured(s, order) {
    return (order || s.chunks.map((_, i) => i)).map((i, pos) => {
      let c = esc(s.chunks[i]);
      if (pos === 0) c = c.charAt(0).toUpperCase() + c.slice(1);
      return (s.verbs || []).includes(i) ? `<span class="v">${c}</span>` : c;
    }).join(' ') + endPunct(s);
  }

  function render() {
    const s = list[idx];
    const r = RULES[s.rule] || null;
    $('sb-count').textContent = `${idx + 1} / ${list.length}` + (tried ? ` · ${score}/${tried} right first time` : '');
    $('sb-en').textContent = s.en;
    $('sb-rule').innerHTML = r ? `<span class="sb-rule-name">${r.name}</span>` : '';
    $('sb-answer').innerHTML = picked.length
      ? picked.map((ci, pos) => `<button type="button" class="sb-chip in" data-pos="${pos}">${esc(s.chunks[ci])}</button>`).join('')
      : '<span class="sb-placeholder">Tap the pieces below in the right order…</span>';
    $('sb-pool').innerHTML = pool.map((ci, pos) =>
      `<button type="button" class="sb-chip" data-pool="${pos}">${esc(s.chunks[ci])}</button>`).join('');
    $('sb-check').disabled = picked.length !== s.chunks.length || done;
    const prev = $('sb-prev');
    if (prev) prev.disabled = idx === 0;
    const nw = $('sb-new');
    if (nw) nw.style.display = (idx < maxIdx && firstOpen() >= 0) ? '' : 'none';   // only while browsing back
    history[idx] = { picked: [...picked], pool: [...pool], done, ok: history[idx] ? history[idx].ok : null };
  }

  // first position after idx whose sentence has not been checked yet (-1 if none)
  function firstOpen() {
    for (let i = idx + 1; i < list.length; i++) if (!history[i] || !history[i].done) return i;
    return -1;
  }

  function setButtons() {
    $('sb-check').style.display = done ? 'none' : '';
    $('sb-next').style.display = done ? '' : 'none';
    $('sb-next').textContent = idx === list.length - 1 ? '🔁 Start again' : 'Next sentence →';
  }

  function load() {
    const s = list[idx];
    picked = []; done = false;
    let order = shuffle(s.chunks.map((_, i) => i));
    // avoid presenting it already solved
    for (let k = 0; k < 5 && order.every((v, i) => v === i); k++) order = shuffle(order);
    pool = order;
    history[idx] = null;
    $('sb-fb').innerHTML = '';
    setButtons();
    render();
  }

  // show sentence at position i: restore its saved state, or start it fresh
  function goTo(i) {
    idx = i;
    maxIdx = Math.max(maxIdx, idx);
    const h = history[idx];
    if (!h) { load(); return; }
    picked = [...h.picked]; pool = [...h.pool]; done = h.done;
    $('sb-fb').innerHTML = done ? feedbackHtml(list[idx], h.ok) : '';
    setButtons();
    render();
  }

  function feedbackHtml(s, okText) {
    const r = RULES[s.rule];
    const tip = `${r ? `<div class="sb-tip"><b>${r.name}:</b> ${r.tip}</div>` : ''}${s.note ? `<div class="sb-tip">💡 ${s.note}</div>` : ''}`;
    const say = `<button class="speak-btn" type="button" data-speak="${esc(sentenceText(s) + endPunct(s))}" title="Listen">🔊</button>`;
    return okText
      ? `<div class="sb-ok">✅ Goed zo! ${say}<div class="sb-full">${coloured(s, picked)}</div></div>${tip}`
      : `<div class="sb-bad">❌ Not quite. You wrote: <div class="sb-full wrong">${coloured(s, picked)}</div>Correct: ${say}<div class="sb-full">${coloured(s)}</div></div>${tip}`;
  }

  function check() {
    const s = list[idx];
    const ok = [s.chunks.map((_, i) => i)].concat(s.alt || [])
      .some(o => o.length === picked.length && o.every((v, i) => v === picked[i]));
    // also accept an order that produces identical text (duplicate chunks)
    const okText = ok || sentenceText(s, picked) === sentenceText(s);
    done = true;
    if (!s._tried) { s._tried = true; tried++; if (okText && !s._hinted) score++; }
    $('sb-fb').innerHTML = feedbackHtml(s, okText);
    history[idx] = { picked: [...picked], pool: [...pool], done, ok: okText };
    setButtons();
    render();
  }

  function next() {
    if (idx === list.length - 1) {
      list = shuffle(list); list.forEach(s => { delete s._tried; delete s._hinted; });
      score = tried = 0; history = []; maxIdx = 0;
      goTo(0);
    } else goTo(idx + 1);
  }

  function initBuilder() {
    const wrap = $('sb-wrap');
    if (!wrap) return;
    const data = (window.SENTENCES || []).filter(s => Array.isArray(s.chunks) && s.chunks.length > 1);
    if (!data.length) { wrap.style.display = 'none'; return; }
    list = shuffle(data);
    wrap.addEventListener('click', e => {
      const t = e.target;
      const p = t.closest('[data-pool]');
      if (p && !done) { picked.push(pool.splice(+p.dataset.pool, 1)[0]); render(); return; }
      const a = t.closest('.sb-chip.in');
      if (a && !done) { pool.push(picked.splice(+a.dataset.pos, 1)[0]); render(); return; }
      if (t.closest('#sb-check')) { check(); return; }
      if (t.closest('#sb-next')) { next(); return; }
      if (t.closest('#sb-prev')) { if (idx > 0) goTo(idx - 1); return; }
      if (t.closest('#sb-new')) { const i = firstOpen(); if (i >= 0) goTo(i); return; }
      if (t.closest('#sb-reset') && !done) { load(); return; }
      if (t.closest('#sb-hint') && !done) {
        // hint: place the next correct chunk
        const s = list[idx];
        s._hinted = true;
        const want = picked.length;
        const goodSoFar = picked.every((v, i) => v === i);
        if (!goodSoFar) { pool = pool.concat(picked); picked = []; }
        const at = pool.indexOf(goodSoFar ? want : 0);
        if (at >= 0) picked.push(pool.splice(at, 1)[0]);
        render();
      }
    });
    const rulesBox = $('sb-rules');
    if (rulesBox) {
      const used = [...new Set(data.map(s => s.rule))].filter(k => RULES[k]);
      rulesBox.innerHTML = used.map(k => `<div class="sb-rule-card"><b>${RULES[k].name}</b><div>${RULES[k].tip}</div></div>`).join('');
    }
    load();
  }

  document.addEventListener('DOMContentLoaded', () => {
    try { initBuilder(); } catch (e) { console.error('[lesson] sentence builder failed:', e); }
  });
  window.SENTENCE_RULES = RULES;
})();
