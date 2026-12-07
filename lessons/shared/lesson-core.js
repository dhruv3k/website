// ═══════════════════════════════════════════════════
// LeerVlaams — Listening lesson core (shared by all episodes)
//
// Each episode page loads, in order:
//   shared/lesson-core.js, words.js (window.WORDS, window.WORD_ALIASES),
//   story.js (window.SEGMENTS), quiz.js (window.QUIZ)
// On DOMContentLoaded this file runs initQuiz() and initLesson(), each guarded,
// so a problem in one part (e.g. a word-data typo) cannot kill the others.
//
// No inline onclick="...JSON..." handlers: all clicks go through event
// delegation with data-* attributes. (The original bug was JSON.stringify()
// output — full of double quotes — placed inside onclick="...", which broke
// every quiz answer button and form/synonym pill.)
// ═══════════════════════════════════════════════════
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function guard(name, fn) {
    try { fn(); } catch (e) { console.error('[lesson] ' + name + ' failed:', e); }
  }

  // ─── THEME (shared with the main LeerVlaams app) ───
  function readTheme() {
    const q = new URLSearchParams(location.search).get('theme');
    if (q === 'kids' || q === 'office') return q;
    try {
      const raw = localStorage.getItem('leervlaams_theme');
      if (raw) {
        let v = raw;
        try { v = JSON.parse(raw); } catch (e) { /* plain string */ }
        if (v === 'kids' || v === 'office') return v;
      }
    } catch (e) { /* storage blocked (file://) */ }
    return 'office';
  }
  function applyTheme() {
    const t = readTheme();
    document.body.classList.toggle('theme-kids', t === 'kids');
    document.body.classList.toggle('theme-office', t !== 'kids');
  }

  // ─── TEXT TO SPEECH (prefers Belgian Dutch) ───
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => v.lang === 'nl-BE') ||
            vs.find(v => /^nl[-_]BE/i.test(v.lang)) ||
            vs.find(v => /^nl/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    const clean = String(text).replace(/<[^>]*>/g, '').replace(/[—–]/g, ',');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = voice ? voice.lang : 'nl-BE';
    if (voice) u.voice = voice;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  const speakBtn = text =>
    `<button class="speak-btn" type="button" data-speak="${esc(text)}" title="Listen" aria-label="Listen">🔊</button>`;

  // ─── MINI-CARD EXAMPLE REGISTRY (avoids JSON in HTML attributes) ───
  let miniStore = [];
  function miniRef(label, examples) {
    miniStore.push({ label, examples: Array.isArray(examples) ? examples : [] });
    return miniStore.length - 1;
  }

  // ─── STORY ───
  let tokenMap = {};
  function words() { return window.WORDS || {}; }

  function buildTokenMap() {
    tokenMap = {};
    Object.keys(words()).forEach(k => { tokenMap[k.toLowerCase()] = k; });
    Object.assign(tokenMap, window.WORD_ALIASES || {});
  }

  function wordSpan(k, t, text) {
    const w = words()[k];
    return `<span class="word-btn ${w.typeClass || ''}" role="button" tabindex="0" data-key="${esc(k)}" data-time="${t}">${text}</span>`;
  }

  function buildStory() {
    buildTokenMap();
    const W = words();
    let html = '';
    (window.SEGMENTS || []).forEach(seg => {
      const [t, wordKey, text] = seg;
      if (!wordKey) {
        html += text.split(/(\s+|[,.\-–!?\n;:'"()\[\]]+)/).map(tok => {
          const c = tok.replace(/[^a-zA-ZÀ-ÿéëïöü']/g, '').toLowerCase();
          const k = tokenMap[c];
          return (k && W[k]) ? wordSpan(k, t, tok) : esc(tok);
        }).join('').replace(/\n/g, '<br>');
      } else {
        const k = tokenMap[wordKey.toLowerCase()] || tokenMap[wordKey];
        html += (k && W[k]) ? wordSpan(k, t, text) : esc(text);
      }
    });
    $('story-text').innerHTML = html;
  }

  // ─── AUDIO / VIDEO SYNC ───
  function initAudioSync() {
    const media = $('media');
    if (!media) return;
    const spans = [...document.querySelectorAll('.word-btn[data-time]')]
      .map(el => ({ el, t: parseFloat(el.dataset.time) }));
    let last = null;
    media.addEventListener('timeupdate', () => {
      const now = media.currentTime;
      let best = null;
      for (const s of spans) { if (s.t <= now) best = s.el; else break; }
      if (best === last) return;
      if (last) last.classList.remove('playing');
      if (best) {
        best.classList.add('playing');
        const box = $('story-text');
        const r = best.getBoundingClientRect(), b = box.getBoundingClientRect();
        if (r.top < b.top || r.bottom > b.bottom) {
          box.scrollTop += r.top - b.top - b.height / 3;
        }
      }
      last = best;
    });
    // Tapping a word while holding Alt/long-press is not needed; double-click seeks.
    $('story-text').addEventListener('dblclick', e => {
      const el = e.target.closest('.word-btn[data-time]');
      if (el) { media.currentTime = parseFloat(el.dataset.time); media.play(); }
    });
  }

  // ─── PROGRESS ───
  const explored = new Set();
  function updateProgress() {
    const total = Object.keys(words()).length || 1;
    $('prog').style.width = Math.round(explored.size / total * 100) + '%';
    $('prog-label').textContent = `${explored.size} / ${Object.keys(words()).length} words explored`;
  }
  function initProgress() { updateProgress(); }

  // ─── WORD CARD ───
  function exampleHtml(e, cls) {
    return `<div class="${cls}"><div class="nl">${speakBtn(e.nl)}${e.nl}</div><div class="en">${e.en}</div></div>`;
  }

  function showWord(key, btn) {
    document.querySelectorAll('.word-btn.active').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const w = words()[key];
    if (!w) return;
    explored.add(key);
    updateProgress();
    miniStore = [];

    $('wc-word').innerHTML = esc(key) + ' ' + speakBtn(key);
    $('wc-pron').textContent = w.pron || '';

    const tapHint = '<small class="tap-hint">(tap)</small>';
    const quoteHtml = w.storyQuote ? `
      <div class="section-title">📖 In the story</div>
      <div class="story-quote">${speakBtn(w.storyQuote)}"${w.storyQuote}"</div>` : '';

    const formsHtml = w.forms && w.forms.length ? `
      <div class="section-title">📋 Forms ${tapHint}</div>
      <div class="forms-grid">${w.forms.map(f =>
        `<div class="form-cell" role="button" tabindex="0" data-mini="${miniRef(f.value, f.examples)}">
          <div class="lbl">${f.label}</div><div class="val">${f.value}</div>
        </div>`).join('')}</div>` : '';

    const pills = (arr, title, cls) => arr && arr.length ? `
      <div class="section-title">${title} ${tapHint}</div>
      <div class="pill-row">${arr.map(s =>
        `<span class="pill ${cls}" role="button" tabindex="0" data-mini="${miniRef(s.word, s.examples)}">${s.word}</span>`
      ).join('')}</div>` : '';

    const exHtml = w.examples && w.examples.length ? `
      <div class="section-title">💬 Examples</div>
      ${w.examples.map(e => exampleHtml(e, 'example')).join('')}` : '';

    $('wc-body').innerHTML = `
      <div class="tag wc-type-tag ${w.typeClass || ''}">${w.type || ''}</div>
      <div class="meaning">${w.meaning || ''}</div>
      ${w.root ? `<div class="section-title">🌱 Root &amp; Origin</div><div class="root-box">${w.root}</div>` : ''}
      ${quoteHtml}${formsHtml}${pills(w.synonyms, '≈ Synonyms', '')}${pills(w.antonyms, '⟺ Antonyms', 'ant')}
      <div id="mini-slot"></div>
      ${exHtml}`;

    $('card-panel').classList.add('open');
    $('wc-body').scrollTop = 0;
    if (window.matchMedia('(max-width:680px)').matches) {
      $('card-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closeCard() {
    $('card-panel').classList.remove('open');
    document.querySelectorAll('.word-btn.active').forEach(b => b.classList.remove('active'));
  }

  function showMini(label, examples) {
    const slot = $('mini-slot');
    if (!slot) return;
    const exArr = Array.isArray(examples) ? examples : [];
    const exHtml = exArr.slice(0, 2).map(e => exampleHtml(e, 'mini-ex')).join('') ||
      '<div class="mini-ex"><div class="nl">—</div></div>';
    slot.innerHTML = `<div id="mini-card"><div class="mini-title">📝 "${label}"</div>${exHtml}</div>`;
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ─── QUIZ ───
  let qIdx = 0, answered = false, score = 0, order = [];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function loadQuiz() {
    const quiz = window.QUIZ || [];
    if (!quiz.length) { $('quiz-q').textContent = 'No quiz for this episode yet.'; return; }
    const q = quiz[order[qIdx]];
    $('quiz-q').textContent = `Q${qIdx + 1}/${quiz.length}: ${q.q}`;
    $('quiz-fb').textContent = '';
    $('btn-next').disabled = true;
    $('btn-next').textContent = qIdx === quiz.length - 1 ? 'See score →' : 'Next question →';
    answered = false;
    $('quiz-opts').innerHTML = shuffle(q.opts).map(o =>
      `<button type="button" data-answer="${esc(o)}">${esc(o)}</button>`).join('');
  }

  function ansQ(btn) {
    if (answered) return;
    answered = true;
    const q = window.QUIZ[order[qIdx]];
    const chosen = btn.dataset.answer;
    const buttons = document.querySelectorAll('#quiz-opts button');
    buttons.forEach(b => { b.disabled = true; });
    if (chosen === q.a) {
      score++;
      btn.classList.add('correct');
      $('quiz-fb').textContent = '✅ Correct! Goed gedaan!';
    } else {
      btn.classList.add('wrong');
      $('quiz-fb').textContent = `❌ Not quite. Answer: "${q.a}"`;
      buttons.forEach(b => { if (b.dataset.answer === q.a) b.classList.add('correct'); });
    }
    $('quiz-score').textContent = `Score: ${score} / ${qIdx + 1}`;
    $('btn-next').disabled = false;
  }

  function nextQuestion() {
    const n = (window.QUIZ || []).length;
    if (qIdx === n - 1 && $('quiz-opts').children.length) {
      const pct = Math.round(score / n * 100);
      $('quiz-q').textContent = `🎉 Klaar! You scored ${score} / ${n} (${pct}%).`;
      $('quiz-opts').innerHTML = '';
      $('quiz-fb').textContent = pct >= 80 ? 'Uitstekend! 🌟' : pct >= 50 ? 'Goed bezig! Keep listening. 👍' : 'Listen to the story again and try once more. 💪';
      $('btn-next').textContent = '🔁 Try again';
      return;
    }
    if (!$('quiz-opts').children.length) { // restart after score screen
      initQuiz();
      return;
    }
    qIdx++;
    loadQuiz();
  }

  function initQuiz() {
    qIdx = 0; score = 0;
    order = shuffle((window.QUIZ || []).map((_, i) => i));
    $('quiz-score').textContent = '';
    loadQuiz();
  }

  function initLesson() {
    guard('buildStory', buildStory);
    guard('initAudioSync', initAudioSync);
    guard('initProgress', initProgress);
  }

  // ─── EVENT DELEGATION ───
  function activate(e) {
    const t = e.target;
    const sp = t.closest('[data-speak]');
    if (sp) { e.stopPropagation(); speak(sp.dataset.speak); return; }
    const wb = t.closest('.word-btn[data-key]');
    if (wb) { showWord(wb.dataset.key, wb); return; }
    const mini = t.closest('[data-mini]');
    if (mini) { const m = miniStore[+mini.dataset.mini]; if (m) showMini(m.label, m.examples); return; }
    const ans = t.closest('#quiz-opts button[data-answer]');
    if (ans) { ansQ(ans); return; }
    if (t.closest('#btn-next')) { nextQuestion(); return; }
    if (t.closest('.wc-close')) { closeCard(); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    guard('theme', applyTheme);
    document.addEventListener('click', activate);
    document.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) {
        e.preventDefault(); activate(e);
      }
      if (e.key === 'Escape') closeCard();
    });
    guard('initQuiz', initQuiz);   // quiz first: independent of story/word data
    guard('initLesson', initLesson);
  });

  // Public API
  Object.assign(window, { initLesson, initQuiz, showWord, showMini, closeCard, speak });
})();
