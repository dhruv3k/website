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

  const norm = tok => tok.replace(/[’]/g, "'").replace(/[^a-zA-ZÀ-ÿ']/g, '').toLowerCase();
  function cardKey(tok) {
    const k = tokenMap[norm(tok)];
    return (k && words()[k]) ? k : null;
  }

  // Story formats:
  //  • window.STORY = [{ t, words: [[text, start, end], ...] } | { t, sfx: "[muziek]" }, ...]  ← word-level
  //  • window.SEGMENTS = [[startSec, wordKey|null, text], ...]                                  ← legacy
  let timed = [];   // [{el, s, e}] in time order, for the karaoke highlight
  function buildStory() {
    buildTokenMap();
    const box = $('story-text');
    if (Array.isArray(window.STORY) && window.STORY.length) {
      box.innerHTML = window.STORY.map(line => {
        if (line.sfx) return `<div class="sfx">${esc(line.sfx)}</div>`;
        if (line.h) return `<h3 class="story-h">${esc(line.h)}</h3>`;
        return `<p class="line">` + line.words.map(tok => {
          const [w, st, en] = Array.isArray(tok) ? tok : [tok];
          const k = cardKey(w);
          const cls = k ? `w word-btn ${words()[k].typeClass || ''}` : 'w';
          const extra = k ? ` role="button" tabindex="0" data-key="${esc(k)}"` : '';
          const tm = typeof st === 'number' ? ` data-s="${st}" data-e="${en}"` : '';
          return `<span class="${cls}"${tm}${extra}>${esc(w)}</span>`;
        }).join(' ') + '</p>';
      }).join('');
    } else {
      let html = '';
      (window.SEGMENTS || []).forEach(([t, wordKey, text]) => {
        html += text.split(/(\s+|[,.\-–!?\n;:'"()\[\]]+)/).map(tok => {
          const k = wordKey ? (tokenMap[wordKey.toLowerCase()] || null) : cardKey(tok);
          if (k && words()[k]) return `<span class="w word-btn ${words()[k].typeClass || ''}" role="button" tabindex="0" data-key="${esc(k)}" data-s="${t}">${esc(tok)}</span>`;
          return /[A-Za-zÀ-ÿ]/.test(tok) ? `<span class="w" data-s="${t}">${esc(tok)}</span>` : esc(tok);
        }).join('').replace(/\n/g, '<br>');
      });
      box.innerHTML = html;
    }
    timed = [...box.querySelectorAll('.w[data-s]')]
      .map(el => ({ el, s: parseFloat(el.dataset.s), e: parseFloat(el.dataset.e || 'NaN') }));
  }

  // ─── MEDIA: local video file if present, else the official YouTube embed ───
  // Downloaded videos are NOT committed (copyright): the local file plays when the
  // page is opened from disk; the published site embeds YouTube's own player.
  const media = {
    kind: null, el: null, yt: null,
    time() {
      if (this.kind === 'video') return this.el.currentTime;
      return (this.yt && this.yt.getCurrentTime) ? this.yt.getCurrentTime() : 0;
    },
    playing() {
      if (this.kind === 'video') return !this.el.paused;
      return !!(this.yt && this.yt.getPlayerState && this.yt.getPlayerState() === 1);
    },
    seek(t) {
      if (this.kind === 'video') { this.el.currentTime = t; this.el.play(); }
      else if (this.yt && this.yt.seekTo) { this.yt.seekTo(t, true); this.yt.playVideo(); }
    }
  };

  function initMedia(onActivity) {
    const cfg = window.LESSON || {};
    const slot = $('media-slot');
    if (!slot) return;
    if (cfg.reading) {             // reading lesson: no audio/video at all
      const w = document.querySelector('.media-wrap');
      if (w) w.remove();
      return;
    }
    const ytLink = id => `<a href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">open on YouTube ↗</a>`;
    const useYouTube = () => {
      if (!cfg.youtube) {
        slot.innerHTML = '<div class="media-missing">🎬 Video not available — put the video file next to this page to watch along.</div>';
        return;
      }
      slot.innerHTML = '<div class="yt-frame"><div id="yt-player"></div></div>';
      $('media-note').innerHTML = 'Video via YouTube · ' + ytLink(cfg.youtube);
      media.kind = 'youtube';
      const make = () => {
        media.yt = new YT.Player('yt-player', {
          videoId: cfg.youtube,
          playerVars: { rel: 0, playsinline: 1 },
          events: {
            onStateChange: onActivity,
            onError: () => {
              slot.innerHTML = `<div class="media-missing">This video can't be played here — ${ytLink(cfg.youtube)} and read along below.</div>`;
            }
          }
        });
      };
      if (window.YT && YT.Player) make();
      else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (prev) prev(); make(); };
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    };
    if (!cfg.video) { useYouTube(); return; }
    const v = document.createElement('video');
    v.id = 'media'; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    let failed = false;
    const fail = () => { if (!failed) { failed = true; media.kind = null; useYouTube(); } };
    const src = document.createElement('source');
    src.src = cfg.video; src.type = 'video/mp4';
    src.addEventListener('error', fail);
    v.addEventListener('error', fail);
    v.appendChild(src);
    ['play', 'seeked'].forEach(ev => v.addEventListener(ev, onActivity));
    slot.innerHTML = '';
    slot.appendChild(v);
    media.kind = 'video'; media.el = v;
  }

  // ─── KARAOKE SYNC: highlight the word being spoken ───
  let follow = true, userScrollUntil = 0, cur = null, curLine = null, loopOn = false;
  function findIdx(t) {           // last word with start <= t (binary search)
    let lo = 0, hi = timed.length - 1, ans = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (timed[m].s <= t) { ans = m; lo = m + 1; } else hi = m - 1; }
    return ans;
  }
  function stickyBottom() {
    const w = document.querySelector('.media-wrap');
    return w ? Math.max(0, w.getBoundingClientRect().bottom) : 0;
  }
  function render() {
    const t = media.time();
    const i = findIdx(t + 0.05);
    let el = null;
    if (i >= 0) {
      const w = timed[i];
      const end = isNaN(w.e) ? Infinity : w.e;
      if (t <= end + 1.5) el = w.el;   // drop the highlight during long gaps (music, laughter)
    }
    if (el === cur) return;
    if (cur) cur.classList.remove('now');
    if (el) el.classList.add('now');
    cur = el;
    const line = el ? el.closest('.line') : null;
    if (line === curLine) return;
    if (curLine) curLine.classList.remove('current');
    if (line) line.classList.add('current');
    curLine = line;
    if (line && follow && Date.now() > userScrollUntil) {
      const r = line.getBoundingClientRect(), top = stickyBottom(), vh = window.innerHeight;
      if (r.top < top + 8 || r.bottom > vh - 40) {
        window.scrollBy({ top: r.top - top - (vh - top) * 0.25, behavior: 'smooth' });
      }
    }
  }
  function tick() {
    render();
    if (media.playing()) requestAnimationFrame(tick); else loopOn = false;
  }
  function startLoop() {
    if (!loopOn) { loopOn = true; requestAnimationFrame(tick); }
    else render();
  }

  function initAudioSync() {
    initMedia(startLoop);
    // pause auto-follow for a few seconds when the reader scrolls by hand
    ['wheel', 'touchmove'].forEach(ev =>
      window.addEventListener(ev, () => { userScrollUntil = Date.now() + 6000; }, { passive: true }));
    const fb = $('follow-toggle');
    if (fb) fb.addEventListener('change', () => { follow = fb.checked; if (follow) userScrollUntil = 0; });
    // keep the sticky word card just below the sticky video
    const wrap = document.querySelector('.media-wrap');
    if (wrap && 'ResizeObserver' in window) {
      new ResizeObserver(() =>
        document.documentElement.style.setProperty('--media-h', wrap.offsetHeight + 'px')).observe(wrap);
    }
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
    document.body.classList.add('card-open');
  }

  function closeCard() {
    $('card-panel').classList.remove('open');
    document.body.classList.remove('card-open');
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
  // answers[pos] = chosen nl text (first answer only); optOrders[pos] = shuffled options shown.
  // You can only move forward after answering, so the answered questions are always 0..answers.length-1.
  let qIdx = 0, answered = false, score = 0, order = [], answers = [], optOrders = [], onScore = false;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = (id, on) => { const el = $(id); if (el) el.style.display = on ? '' : 'none'; };

  function updateQuizNav() {
    const n = (window.QUIZ || []).length;
    const prev = $('btn-prev');
    if (prev) prev.disabled = onScore ? !n : qIdx === 0;
    // ⏭ only while looking back at an answered question that is not the latest one, and an open question exists
    show('btn-open', !onScore && qIdx < answers.length - 1 && answers.length < n);
  }

  function loadQuiz() {
    const quiz = window.QUIZ || [];
    if (!quiz.length) { $('quiz-q').textContent = 'No quiz for this episode yet.'; return; }
    onScore = false;
    const q = quiz[order[qIdx]];
    $('quiz-q').innerHTML = `<div class="q-num">Vraag ${qIdx + 1} / ${quiz.length}</div>` +
      `<div class="q-nl">${esc(q.q)} ${speakBtn(q.q)}</div>` +
      (q.q_en ? `<div class="q-en">${esc(q.q_en)}</div>` : '');
    $('quiz-fb').textContent = '';
    $('btn-next').disabled = true;
    $('btn-next').textContent = qIdx === quiz.length - 1 ? 'Bekijk je score →' : 'Volgende vraag →';
    answered = false;
    if (!optOrders[qIdx]) optOrders[qIdx] = shuffle(q.opts);
    $('quiz-opts').innerHTML = optOrders[qIdx].map(o => {
      const nl = optNl(o), en = typeof o === 'object' ? o.en : '';
      return `<button type="button" data-answer="${esc(nl)}"><span class="o-nl">${esc(nl)}</span>` +
        (en ? `<span class="o-en">${esc(en)}</span>` : '') + '</button>';
    }).join('');
    if (answers[qIdx] !== undefined) showAnswered(q, answers[qIdx]);   // restore a past answer
    updateQuizNav();
  }

  // QUIZ item: { q, q_en, opts: [{nl, en}] | ["…"], a: "<nl text of the correct option>" }
  const optNl = o => (o && typeof o === 'object') ? o.nl : String(o);
  function answerLabel(q) {
    const o = (q.opts || []).find(x => optNl(x) === q.a);
    return o && typeof o === 'object' && o.en ? `${o.nl} (${o.en})` : q.a;
  }

  // Mark the options + bilingual feedback for an answered question (fresh or restored)
  function showAnswered(q, chosen) {
    answered = true;
    const buttons = document.querySelectorAll('#quiz-opts button');
    buttons.forEach(b => { b.disabled = true; });
    const btn = [...buttons].find(b => b.dataset.answer === chosen);
    if (chosen === q.a) {
      if (btn) btn.classList.add('correct');
      $('quiz-fb').innerHTML = '✅ Juist! Goed gedaan! <span class="q-en">Correct!</span>';
    } else {
      if (btn) btn.classList.add('wrong');
      $('quiz-fb').innerHTML = `❌ Niet helemaal. Het juiste antwoord: <b>${esc(answerLabel(q))}</b> <span class="q-en">Not quite.</span>`;
      buttons.forEach(b => { if (b.dataset.answer === q.a) b.classList.add('correct'); });
    }
    $('btn-next').disabled = false;
  }

  function ansQ(btn) {
    if (answered || answers[qIdx] !== undefined) return;
    const q = window.QUIZ[order[qIdx]];
    const chosen = btn.dataset.answer;
    answers[qIdx] = chosen;                 // first answer only: counted once
    if (chosen === q.a) score++;
    showAnswered(q, chosen);
    $('quiz-score').textContent = `Score: ${score} / ${answers.length}`;
    updateQuizNav();
  }

  function showScore() {
    const n = (window.QUIZ || []).length;
    onScore = true;
    const pct = Math.round(score / n * 100);
    $('quiz-q').innerHTML = `<div class="q-nl">🎉 Klaar! Je score: ${score} / ${n} (${pct}%)</div><div class="q-en">Done! You scored ${score} out of ${n}.</div>`;
    $('quiz-opts').innerHTML = '';
    $('quiz-fb').textContent = pct >= 80 ? 'Uitstekend! 🌟' : pct >= 50 ? 'Goed bezig! Keep listening. 👍' : 'Listen to the story again and try once more. 💪';
    $('btn-next').disabled = false;
    $('btn-next').textContent = '🔁 Opnieuw proberen';
    updateQuizNav();
  }

  function nextQuestion() {
    const n = (window.QUIZ || []).length;
    if (onScore) { initQuiz(); return; }     // restart after score screen
    if (answers[qIdx] === undefined) return;
    if (qIdx === n - 1) { showScore(); return; }
    qIdx++;
    loadQuiz();
  }

  function prevQuestion() {
    const n = (window.QUIZ || []).length;
    if (onScore) { qIdx = n - 1; loadQuiz(); return; }
    if (qIdx === 0) return;
    qIdx--;
    loadQuiz();
  }

  function firstOpenQuestion() {
    const n = (window.QUIZ || []).length;
    if (answers.length >= n) return;
    qIdx = answers.length;
    loadQuiz();
  }

  function initQuiz() {
    qIdx = 0; score = 0; answers = []; optOrders = []; onScore = false;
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
    const pw = t.closest('#story-text .w[data-s]');
    if (pw) { media.seek(Math.max(0, parseFloat(pw.dataset.s) - 0.2)); startLoop(); return; }
    const mini = t.closest('[data-mini]');
    if (mini) { const m = miniStore[+mini.dataset.mini]; if (m) showMini(m.label, m.examples); return; }
    const ans = t.closest('#quiz-opts button[data-answer]');
    if (ans) { ansQ(ans); return; }
    if (t.closest('#btn-next')) { nextQuestion(); return; }
    if (t.closest('#btn-prev')) { prevQuestion(); return; }
    if (t.closest('#btn-open')) { firstOpenQuestion(); return; }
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
    $('story-text').addEventListener('dblclick', e => {
      const el = e.target.closest('.w[data-s]');
      if (el) { media.seek(Math.max(0, parseFloat(el.dataset.s) - 0.2)); startLoop(); }
    });
  });

  // Public API
  Object.assign(window, { initLesson, initQuiz, showWord, showMini, closeCard, speak });
  window.LessonDebug = { media, render: () => render() };  // for tests / console
})();
