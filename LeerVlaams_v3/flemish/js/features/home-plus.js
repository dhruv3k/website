// home-plus.js: ☆ tags for words and exercise questions, and the personal sections of Home.
// - window.Tags: words (verb or MINI_TABS item) and questions (sentence + answer), localStorage 'leervlaams_tags'.
// - ☆ buttons are added (MutationObserver) to word cards (full view), verb rows (full table), every exercise
//   card, and the word-links popup (word-links.js calls Tags.starHtml).
// - HomePlus.html() (called by ui-shell's renderHome): word of the day, ⭐ tagged words (tap → jump to the
//   tile via WordLinks), ⭐ tagged questions with a small practice runner right on Home.
(function () {
  'use strict';
  const LS = 'leervlaams_tags';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = () => { try { const v = JSON.parse(localStorage.getItem(LS) || 'null'); return v && v.words && v.qs ? v : { words: [], qs: [] }; } catch (e) { return { words: [], qs: [] }; } };
  let T = load();
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(T)); } catch (e) {} changed(); };
  const subst = s => (typeof substituteNames === 'function' ? substituteNames(s) : s);
  const verbs = () => (typeof VERB_DATA !== 'undefined' ? VERB_DATA.verbs : []);

  // ───────── words ─────────
  // target: {kind:'verb', vi} | {kind:'mini', tab, item}
  function wordKey(t) { return t.kind === 'verb' ? 'v:' + verbs()[t.vi].nl : 'm:' + t.tab + ':' + t.item.nl; }
  function targetOf(k) {
    if (k.startsWith('v:')) { const vi = verbs().findIndex(v => v && v.nl === k.slice(2)); return vi < 0 ? null : { kind: 'verb', vi }; }
    const m = k.match(/^m:([^:]+):(.*)$/);
    if (!m || !window.MINI_TABS || !MINI_TABS[m[1]]) return null;
    for (const sec of MINI_TABS[m[1]].sections || []) for (const it of sec.items || []) if (it.nl === m[2]) return { kind: 'mini', tab: m[1], item: it };
    return null;
  }
  const hasWord = k => T.words.some(w => w.k === k);
  function toggleWord(k) {
    if (hasWord(k)) T.words = T.words.filter(w => w.k !== k);
    else {
      const t = targetOf(k); if (!t) return;
      const v = t.kind === 'verb' ? verbs()[t.vi] : t.item;
      T.words.unshift({ k, nl: v.nl, en: String(v.en || '').replace(/<[^>]+>/g, ''), emoji: v.emoji || '📘', tab: t.kind === 'verb' ? 'verbs' : t.tab, ts: Date.now() });
    }
    save();
  }
  function starHtml(t) {
    const k = wordKey(t), on = hasWord(k);
    return '<button type="button" class="tg-star' + (on ? ' on' : '') + '" data-tgw="' + esc(k) + '" aria-pressed="' + on + '" title="' +
      (on ? 'Tagged · tap to untag' : 'Tag this word (shows on Home)') + '">' + (on ? '★' : '☆') + '</button>';
  }

  // ───────── questions ─────────
  function qKey(q) { return q.key + '|' + q.sent + '|' + q.answer; }
  const hasQ = k => T.qs.some(q => q.k === k);
  function curQuestion(key) {
    try { return window.ExTypes && ExTypes.source ? ExTypes.source(key) : null; } catch (e) { return null; }
  }
  function toggleQ(key) {
    const q = curQuestion(key); if (!q) return;
    const k = qKey(q);
    if (hasQ(k)) T.qs = T.qs.filter(x => x.k !== k);
    else T.qs.unshift({ k, key, sent: q.sent, en: q.en || '', answer: q.answer, prompt: q.prompt || '', ts: Date.now() });
    save();
  }

  // ───────── ☆ buttons on the page ─────────
  function syncStars() {
    document.querySelectorAll('.tg-star[data-tgw]').forEach(b => {
      const on = hasWord(b.dataset.tgw);
      if (b.classList.contains('on') !== on) { b.classList.toggle('on', on); b.textContent = on ? '★' : '☆'; b.setAttribute('aria-pressed', on); }
    });
    document.querySelectorAll('.tg-qstar').forEach(b => {
      const q = curQuestion(b.dataset.tgq), on = !!(q && hasQ(qKey(q)));
      b.classList.toggle('on', on); b.textContent = on ? '★ Tagged' : '☆ Tag'; b.setAttribute('aria-pressed', on);
    });
  }
  function decorate() {
    // word cards (full view): item from the card's sentence id mini_<tab>_<s>_<i>_sent
    document.querySelectorAll('.vocab-card:not(.tg-done)').forEach(card => {
      card.classList.add('tg-done');
      const sd = card.querySelector('[id$="_sent"]');
      const m = sd && sd.id.match(/^mini_(.+)_(\d+)_(\d+)_sent$/);
      if (!m || !window.MINI_TABS || !MINI_TABS[m[1]]) return;
      const sec = MINI_TABS[m[1]].sections[+m[2]], it = sec && sec.items[+m[3]];
      if (it) card.insertAdjacentHTML('afterbegin', starHtml({ kind: 'mini', tab: m[1], item: it }));
    });
    // verb rows (full table)
    document.querySelectorAll('#verb-table tr[data-vi] td.verb-cell:not(.tg-done)').forEach(td => {
      td.classList.add('tg-done');
      const vi = +td.parentNode.dataset.vi;
      if (verbs()[vi]) td.insertAdjacentHTML('beforeend', starHtml({ kind: 'verb', vi }));
    });
    // exercise cards
    const cards = [['verbs', document.getElementById('verb-exercise-card')]];
    Object.keys(window.MINI_TABS || {}).forEach(t => cards.push(['mini:' + t, document.getElementById('mini-exercise-card-' + t)]));
    cards.forEach(([key, box]) => {
      const card = box && box.querySelector('.sent-card');
      if (!card || card.querySelector('.tg-qstar')) return;
      card.insertAdjacentHTML('afterbegin', '<button type="button" class="tg-qstar" data-tgq="' + esc(key) + '">☆ Tag</button>');
    });
    syncStars();
  }
  let tm = null;
  const mo = new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(decorate, 40); });
  function start() { decorate(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  document.addEventListener('click', e => {
    const w = e.target.closest && e.target.closest('.tg-star[data-tgw]');
    if (w) { e.stopPropagation(); e.preventDefault(); toggleWord(w.dataset.tgw); return; }
    const q = e.target.closest && e.target.closest('.tg-qstar');
    if (q) { e.stopPropagation(); e.preventDefault(); toggleQ(q.dataset.tgq); return; }
  }, true);

  // ───────── Home sections ─────────
  function dayItem() {
    const all = [];
    Object.keys(window.MINI_TABS || {}).sort().forEach(tab => (MINI_TABS[tab].sections || []).forEach(sec => (sec.items || []).forEach(it => {
      if (it && it.nl && typeof resolveMiniSentences === 'function' && resolveMiniSentences(it).length && !/[\/…(]/.test(it.nl)) all.push({ tab, it });
    })));
    if (!all.length) return null;
    all.sort((a, b) => (a.tab + a.it.nl).localeCompare(b.tab + b.it.nl));
    const d = new Date(), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    return all[(n * 7919) % all.length];
  }
  function blank(sent, answer) {
    const nl = subst(sent);
    const loc = typeof locateWholeWord === 'function' ? locateWholeWord(nl, answer) : null;
    return loc ? esc(nl.slice(0, loc.index)) + '<span class="hp-blank">▁▁▁</span>' + esc(nl.slice(loc.index + loc.length)) : esc(nl);
  }
  function html() {
    let h = '';
    const d = dayItem();
    if (d) {
      const s = resolveMiniSentences(d.it)[0];
      const t = { kind: 'mini', tab: d.tab, item: d.it };
      h += '<h2 class="ui-h2">Word of the day</h2><div class="hp-card hp-day">' +
        '<span class="hp-day-emoji">' + (d.it.emoji || '📘') + '</span><div class="hp-day-main">' +
        '<div class="hp-day-nl">' + esc(d.it.nl) + ' ' + (typeof speakBtnHtml === 'function' ? speakBtnHtml(d.it.nl) : '') + starHtml(t) + '</div>' +
        '<div class="hp-day-en">' + esc(String(d.it.en || '').replace(/<[^>]+>/g, '')) + '</div>' +
        (s ? '<div class="hp-day-s">' + (typeof highlightSentence === 'function' ? highlightSentence(subst(s.nl)) : esc(subst(s.nl))) + '</div>' : '') +
        '</div><button type="button" class="ui-btn hp-go" data-hp-go="' + esc(wordKey(t)) + '">Open ›</button></div>';
    }
    h += '<h2 class="ui-h2">⭐ Tagged words <span class="hp-n">' + T.words.length + '</span></h2>';
    h += T.words.length
      ? '<div class="hp-chips">' + T.words.map(w => '<span class="hp-chip"><button type="button" class="hp-chip-go" data-hp-go="' + esc(w.k) + '" title="' + esc(w.en) + '">' +
          w.emoji + ' <b>' + esc(w.nl) + '</b> <small>' + esc(w.en) + '</small></button><button type="button" class="hp-x" data-hp-untag="' + esc(w.k) + '" aria-label="Untag">✕</button></span>').join('') + '</div>'
      : '<p class="hp-empty">Tap <b>☆</b> on a word card, a verb or in a word’s popup to keep it here.</p>';
    h += '<h2 class="ui-h2">⭐ Tagged questions <span class="hp-n">' + T.qs.length + '</span>' +
      (T.qs.length ? ' <button type="button" class="ui-btn ui-btn-pri hp-practise" data-hp-run="0">▶ Practise them</button>' : '') + '</h2>';
    h += T.qs.length
      ? '<div id="hp-runner"></div><div class="hp-qs">' + T.qs.slice(0, 8).map((q, i) => '<div class="hp-q"><button type="button" class="hp-q-go" data-hp-run="' + i + '">' + blank(q.sent, q.answer) +
          '</button><button type="button" class="hp-x" data-hp-untagq="' + esc(q.k) + '" aria-label="Untag">✕</button></div>').join('') +
          (T.qs.length > 8 ? '<div class="hp-more">+ ' + (T.qs.length - 8) + ' more in the practice run</div>' : '') + '</div>'
      : '<p class="hp-empty">Tap <b>☆ Tag</b> on any exercise to save that question here.</p>';
    return h;
  }

  // practice runner on Home
  let runI = 0;
  function run(i) {
    const box = document.getElementById('hp-runner');
    if (!box || !T.qs.length) return;
    runI = ((i % T.qs.length) + T.qs.length) % T.qs.length;
    const q = T.qs[runI];
    try { activeExerciseUpdater = null; } catch (e) {}   // don't count these in another tab's score
    const tab = q.key.slice(5), title = q.key === 'verbs' ? 'Verbs' : (window.MINI_TABS && MINI_TABS[tab] && MINI_TABS[tab].title) || tab;
    const label = esc(title) + ' · ' + (runI + 1) + ' / ' + T.qs.length +
      (q.prompt ? ' · fill in ' + q.prompt : '');
    box.innerHTML = buildBlankExercise(q.sent, q.answer, 'hp_q', label, q.en) +
      '<div class="cat-actions hp-run-nav"><button type="button" class="cat-action-btn" data-hp-run="' + (runI - 1) + '">⬅ Previous</button>' +
      '<button type="button" class="cat-action-btn" data-hp-run="' + (runI + 1) + '">Next ➡</button>' +
      '<button type="button" class="cat-action-btn" data-hp-close="1">✕ Close</button></div>';
    box.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const inp = document.getElementById('hp_q_input'); if (inp) inp.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const g = e.target.closest && e.target.closest('[data-hp-go]');
    if (g) { const t = targetOf(g.dataset.hpGo); if (t && window.WordLinks) WordLinks.jump(t); return; }
    const u = e.target.closest && e.target.closest('[data-hp-untag]');
    if (u) { toggleWord(u.dataset.hpUntag); return; }
    const uq = e.target.closest && e.target.closest('[data-hp-untagq]');
    if (uq) { T.qs = T.qs.filter(x => x.k !== uq.dataset.hpUntagq); save(); return; }
    const r = e.target.closest && e.target.closest('[data-hp-run]');
    if (r) { run(+r.dataset.hpRun); return; }
    const c = e.target.closest && e.target.closest('[data-hp-close]');
    if (c) { const b = document.getElementById('hp-runner'); if (b) b.innerHTML = ''; }
  });

  function onHome() { const s = document.getElementById('tab-start'); return s && s.classList.contains('active'); }
  function changed() {
    syncStars();
    if (onHome() && window.UiShell && UiShell.renderHome) {
      const keepRun = document.getElementById('hp-runner') && document.getElementById('hp-runner').innerHTML;
      UiShell.renderHome();
      if (keepRun && T.qs.length) run(runI);
    }
  }

  const css = `
  .tg-star { border: 0; background: none; cursor: pointer; font-size: 1.05rem; line-height: 1; color: var(--text3, #8a93a5); padding: 2px 4px; border-radius: 6px; }
  .tg-star:hover { color: #f59e0b; }
  .tg-star.on { color: #f59e0b; }
  .vocab-card { position: relative; }
  .vocab-card > .tg-star { position: absolute; top: 6px; right: 6px; z-index: 2; }
  td.verb-cell .tg-star { font-size: .9rem; margin-left: 2px; }
  .sent-card { position: relative; }
  .tg-qstar { position: absolute; top: 8px; right: 10px; z-index: 2; border: 1px solid var(--border2, #d5dbe5); background: var(--surface, #fff);
    color: var(--text2, #5b6477); border-radius: 999px; padding: 3px 9px; font: 600 .72rem Inter, system-ui, sans-serif; cursor: pointer; }
  .tg-qstar.on { color: #b45309; border-color: #f59e0b; background: color-mix(in srgb, #f59e0b 12%, var(--surface, #fff)); }
  .exercise-card .exercise-prompt { padding-right: 78px; }
  .wl-row .tg-star { flex: none; }
  .hp-card { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: var(--radius-lg, 14px); background: var(--surface, #fff);
    border: 1px solid var(--border, #e3e7ee); box-shadow: var(--shadow, none); }
  .hp-day-emoji { font-size: 2.4rem; }
  .hp-day-main { flex: 1; min-width: 0; }
  .hp-day-nl { font-weight: 700; font-size: 1.1rem; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
  .hp-day-en { color: var(--text2, #5b6477); font-size: .86rem; }
  .hp-day-s { margin-top: 6px; font-size: .92rem; }
  .hp-n { font-size: .75rem; font-weight: 600; color: var(--text3, #8a93a5); margin-left: 4px; }
  .hp-empty { color: var(--text2, #5b6477); font-size: .86rem; margin: 0 0 6px; }
  .hp-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .hp-chip { display: inline-flex; align-items: center; border: 1px solid var(--border2, #d5dbe5); background: var(--surface, #fff); border-radius: 999px; overflow: hidden; }
  .hp-chip-go { border: 0; background: none; color: var(--text, #1d2433); padding: 6px 4px 6px 10px; cursor: pointer; font: 500 .84rem Inter, system-ui, sans-serif; }
  .hp-chip-go small { color: var(--text2, #5b6477); }
  .hp-x { border: 0; background: none; color: var(--text3, #8a93a5); cursor: pointer; padding: 6px 9px; font-size: .75rem; }
  .hp-x:hover { color: #dc2626; }
  .hp-qs { display: flex; flex-direction: column; gap: 6px; }
  .hp-q { display: flex; align-items: center; border: 1px solid var(--border, #e3e7ee); background: var(--surface, #fff); border-radius: 12px; }
  .hp-q-go { flex: 1; text-align: left; border: 0; background: none; color: var(--text, #1d2433); padding: 9px 12px; cursor: pointer; font: 500 .88rem Inter, system-ui, sans-serif; }
  .hp-blank { color: var(--accent, #4f7cff); letter-spacing: -1px; }
  .hp-more { font-size: .78rem; color: var(--text2, #5b6477); padding: 2px 4px; }
  .hp-practise { margin-left: 8px; padding: 5px 12px; font-size: .78rem; vertical-align: middle; }
  #hp-runner:not(:empty) { margin-bottom: 12px; }
  .hp-run-nav { margin-top: 8px; }
  .ui-home-browse { margin: 18px 0 6px; display: flex; justify-content: center; }
  `;
  const st = document.createElement('style'); st.id = 'home-plus-style'; st.textContent = css; document.head.appendChild(st);
  window.addEventListener('load', () => document.head.appendChild(st));

  window.Tags = { starHtml, wordKey, toggleWord, toggleQ, get data() { return T; } };
  window.HomePlus = { html, run };
})();
