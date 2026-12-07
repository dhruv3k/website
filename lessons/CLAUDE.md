# Dutch Learning — Ketnet Junior Lessons
# Claude Code continuation prompt

## Context

This work extends an existing project: **LeerVlaams** — a self-contained Flemish Dutch learning app
hosted at https://dhruv3k.github.io/website/LeerVlaams_v3/flemish/index.html
GitHub repo: https://github.com/dhruv3k/website

LeerVlaams already has:
- Grammar tabs: Verbs, Connectors, Pronouns, Adjectives, Determiners, Prepositions
- Topic tabs: Numbers & Time, Phrases, Space, Sea, Birds, Travel, Food, Health, Shopping, Nature, Home, School, Driving, Work
- Three modes: Cards, Table, Exercises
- Text-to-speech via browser Web Speech API (🔊 buttons, prefers Belgian Dutch voice)
- Settings: Theme (Office / Kids), Difficulty (Simple / Natural)
- Built by a Python build script that inlines everything into a single HTML file
- No server needed — opens by double-clicking index.html

**New work:** Add a "Listening" section to LeerVlaams with interactive lessons built from
Ketnet Junior (Flemish children's TV) video transcripts. The first lesson is "De Dierentuin" (The Zoo).

---

## Files in this lessons folder

```
C:\Users\ddhruvna\OneDrive - UGent\Documents\other_info\Dutch_Lessons\website\lessons\
  dierentuin.mp4            ← source video for lesson 1
  dierentuin.txt            ← YouTube transcript with timestamps (tab-separated)
  dierentuin-lesson.html    ← standalone lesson page (self-contained HTML, broken quiz)
  CLAUDE.md                 ← this file
```

---

## Quiz language requirement (all lessons)

Every quiz question shows **Dutch first** (large, bold) with the **English translation in small
italic below**; every answer option shows Dutch with English in small italic below.
`quiz.js` format (rendered by `shared/lesson-core.js`; old string-only quizzes still work):
```js
window.QUIZ = [
  { q: "Waarom at Kamiel zijn ijsje zo snel op?",          // Dutch question
    q_en: "Why did Kamiel eat his ice cream so fast?",      // English translation
    opts: [ { nl: "Zodat de aapjes het niet kregen.", en: "So the monkeys couldn't have it." },
            { nl: "…", en: "…" }, { nl: "…", en: "…" }, { nl: "…", en: "…" } ],
    a: "Zodat de aapjes het niet kregen." }                 // = nl of the correct option
];
```
Always real Dutch in `nl` (for "what does X mean?" questions use a Dutch paraphrase), A2–B1 level.

## Reading lessons (no audio) — e.g. `lessons/lede/` (Lede station heritage sign)

- `window.LESSON = { reading: true }` → lesson-core removes the video area.
- `story.js`: `window.STORY = [{h:"heading"}, {words:["Lede","werd",…]}, …]` — plain string tokens,
  no timestamps; words link to cards via WORDS keys + WORD_ALIASES.
- Own accent colour via a `<style>:root{--accent:…}</style>` after lesson.css (Lede: blue #2b5fa0).
- Extra word type `tag-art` (article/pronoun).

---

## STATUS UPDATE (2026-12-07, later)

- **Videos are NOT committed** (copyright): `.gitignore` excludes `*.mp4`. Each page sets
  `window.LESSON = {video: 'x.mp4', youtube: '<id>'}`; lesson-core plays the local file when
  present (opened from disk), otherwise embeds the official YouTube player.
  NOTE: commit 003d0ce still contains dierentuin.mp4 in history (removed in ba7549f) — a
  history rewrite + force-push is needed to purge it; awaiting the user's OK.
- **Transcripts now come from Whisper, not YouTube captions.** YouTube captions were incomplete
  and bergen.txt was actually a copy of the dierentuin captions. Pipeline per episode:
  `python lessons/tools/transcribe.py lessons/X.mp4 work/X.words.json` (faster-whisper medium,
  ~1× realtime on CPU), then `python lessons/tools/build_story.py work/X.words.json > lessons/X/story.js`.
- story.js format is now word-level: `window.STORY = [{t, words:[[text,start,end],...]}, {t, sfx}]`
  (legacy `window.SEGMENTS` still supported). Karaoke highlight on every word; video is sticky;
  tap a word = seek; tap a coloured word = card; mobile card is a bottom sheet.
- Episodes (playlist "Kaatje Luisterverhalen", Reeks 1): Afl.5 Naar de dierentuin P3MQ-NaWjFo,
  Afl.4 Naar de bergen _9qR243A1_Y, Afl.3 Kermis 96Aw13ZakWg, Afl.2 In het bos XxrKkgYtxiI,
  Afl.1 In bad BtoC8Ieg2Eg.

---

## STATUS (2026-12-07) — Tasks 1 & 2 DONE

- **Quiz bug fixed.** The real root cause was NOT an early JS error (the script ran fine).
  `JSON.stringify()` output (double quotes) was inserted into double-quoted inline
  `onclick="..."` attributes, so every quiz answer button (and every form/synonym/antonym
  pill) had a broken handler → `answered` never set → "Next" stayed disabled.
  Standalone `dierentuin-lesson.html` fixed via a `jsAttr()` escaper.
- **Refactored layout (lives at repo root `lessons/`, not under LeerVlaams_v3):**
  `lessons/shared/lesson.css`, `lessons/shared/lesson-core.js` (event delegation, no inline
  JSON handlers; quiz/story init each guarded), `lessons/dierentuin/{index.html, words.js,
  story.js, quiz.js, dierentuin.mp4}`. Episode files only set `window.WORDS`,
  `window.WORD_ALIASES`, `window.SEGMENTS`, `window.QUIZ`; lesson-core initialises on DOMContentLoaded.
- **Listening tab** added to `LeerVlaams_v3/flemish/index.html` (last item in ☰ Topics menu),
  card links to `../../lessons/dierentuin/index.html`. `index.html#listening` deep-links to it.
- **Theme:** main app now saves `localStorage['leervlaams_theme']` (JSON string `"office"`/`"kids"`);
  lesson pages read it (`body.theme-kids`). `?theme=kids` URL param also works.
- Still open: Task 3 (parse_transcript.py), Task 4 (bergen, kermis episodes — videos+txt are in lessons/), missing word cards.

---

## Task 1 — Fix the broken quiz in dierentuin-lesson.html

**Symptom:** "Next question →" button does nothing.

**Root cause:** The entire `<script>` block is ~1200 lines of word data. If *any* JS error fires
early in that block (bad syntax, failed property access), the whole script aborts silently before
`qIdx`, `quizData`, `loadQuiz` etc. are ever initialised. The button's inline `onclick` then
calls undefined functions.

**Fix:** Move the quiz section (variables + functions) to the very **top** of the script block,
before all word data. Structure:

```html
<script>
// 1. QUIZ ENGINE — first, so a word-data error cannot kill it
let qIdx = 0, answered = false;
const quizData = [ ... ];
function loadQuiz() { ... }
function ansQ(btn, chosen, correct) { ... }
loadQuiz();

// 2. WORD DATABASE
const words = { ... };

// 3. STORY + TOKEN MAP + AUDIO SYNC
// ...
</script>
```

Alternatively split into separate files: `quiz.js`, `words.js`, `story.js`, loaded with
`<script src="...">` tags, each wrapped in `try/catch`.

---

## Task 2 — Integrate into LeerVlaams (GitHub)

### Step 1 — Clone the repo and understand it

```bash
git clone https://github.com/dhruv3k/website.git
cd website
```

Look at:
- `LeerVlaams_v3/flemish/index.html` — the main app (may be generated by build script)
- Any `build.py` or `generate.py` in the repo
- The existing CLAUDE.md at repo root — it describes the build system
- `LeerVlaams_v3/flemish/` for all source files

### Step 2 — Add a "Listening" tab to LeerVlaams

The existing app has grammar tabs (Verbs, Connectors…) and topic tabs.
Add a new top-level tab: **🎧 Listening** (or nest it under Topics).

Each Ketnet Junior episode becomes one entry under Listening:
- 🐘 De Dierentuin (The Zoo) ← lesson 1, ready
- More episodes TBD

### Step 3 — Lesson page architecture

Don't put lesson pages inside the giant inlined index.html. Instead:

```
LeerVlaams_v3/flemish/
  index.html                     ← existing app (links to lessons/)
  lessons/
    shared/
      lesson.css                 ← shared lesson styles (extract from dierentuin-lesson.html)
      lesson-core.js             ← shared JS: showWord(), quiz engine, audio sync, mini-card
    dierentuin/
      index.html                 ← lesson page (loads shared/ + episode-specific files)
      dierentuin.mp4             ← video file
      words.js                   ← word database: window.WORDS = { ... }
      story.js                   ← timestamped segments: window.SEGMENTS = [ ... ]
      quiz.js                    ← quiz questions: window.QUIZ = [ ... ]
    les2/
      index.html
      les2.mp4
      words.js / story.js / quiz.js
```

The main `index.html` tab for Listening just shows episode cards that link to `lessons/dierentuin/`.

### Step 4 — Match LeerVlaams design

The lesson pages should feel like they belong in LeerVlaams:
- Respect the Office / Kids theme setting (read from `localStorage` key used by the main app)
- Use the same colour palette, fonts and card styles as the existing app
- Keep the 🔊 text-to-speech buttons on Dutch example sentences (use Web Speech API,
  prefer `nl-BE` voice: `speechSynthesis.getVoices().find(v => v.lang === 'nl-BE')`)
- Show a breadcrumb: LeerVlaams → Listening → De Dierentuin

### Step 5 — lesson-core.js shared module

Extract from `dierentuin-lesson.html` into `shared/lesson-core.js`:

```js
// Called by each episode's story.js after setting window.WORDS and window.SEGMENTS
function initLesson() {
  buildStory();      // tokenise SEGMENTS → clickable HTML
  initAudioSync();   // timeupdate → highlight current word
  initProgress();    // progress bar
}

// Called by quiz.js after setting window.QUIZ
function initQuiz() { ... }

// Generic word card renderer — reads from window.WORDS
function showWord(key, btn) { ... }
function showMini(label, examples) { ... }
function closeCard() { ... }
```

---

## Task 3 — Transcript parser script

Write `parse_transcript.py` that takes a `.txt` file (YouTube transcript format) and outputs
a `story.js` skeleton with timestamps pre-filled.

**Input format** (`dierentuin.txt`):
```
1	0:01	Kijk naar G. Steld voor.
2	0:05	Dag lieve vriendjes. Ik ga een verhaaltje vertellen...
...
```
Columns: `line_number \t timestamp \t text`
Timestamps are `M:SS` or `H:MM:SS`.

**Output** (`story.js` skeleton):
```js
window.SEGMENTS = [
  [1, null, "Kijk naar G. Steld voor. "],
  [5, null, "Dag lieve vriendjes. Ik ga een "],
  [5, "verhaaltje", "verhaaltje"],
  ...
];
```

Words that exist in `window.WORDS` should be split out with their key; unknown words stay as
`null` plain text. The script should accept a word list as input so it can auto-detect clickable
words.

Usage:
```bash
python parse_transcript.py dierentuin.txt --words word_list.txt > story.js
```

---

## Task 4 — Remaining lessons (episodes 2–5)

The Ketnet Junior playlist has 5 episodes total:
https://www.youtube.com/playlist?list=PLGoZrGudVyJ3gykTWc1Qsxea0Rxbb8A3J

Episode 1: https://www.youtube.com/watch?v=P3MQ-NaWjFo — De Dierentuin (DONE)
Episodes 2–5: not yet downloaded. The user has the video files and transcripts locally.

For each new episode:
1. Put `lesN.mp4` + `lesN.txt` in `lessons/lesN/`
2. Run `parse_transcript.py` to generate `story.js` skeleton
3. Write `words.js` following the word data structure below
4. Write `quiz.js` with 15–20 questions drawn from the story
5. Create `index.html` from the episode template

---

## Word data structure

```js
"wordKey": {
  pron: "[IPA pronunciation]",
  type: "noun|verb|adj|adv|prep|conj|excl",
  typeClass: "tag-noun|tag-verb|tag-adj|tag-adv|tag-prep|tag-conj|tag-excl",
  meaning: "English meaning",
  root: "HTML string: etymology, cognates in English/German",
  storyQuote: "Direct quote from the episode using this word",
  forms: [
    {
      label: "Form label (e.g. 'Plural', 'Past tense')",
      value: "the form",
      examples: [
        {nl: "Dutch sentence.", en: "English translation."},
        {nl: "Second Dutch sentence.", en: "Second translation."}
        // ALWAYS 2 examples minimum — user requirement
      ]
    }
  ],
  synonyms: [ { word: "synonym word", examples: [{nl:"...",en:"..."},{nl:"...",en:"..."}] } ],
  antonyms: [ { word: "antonym word", examples: [{nl:"...",en:"..."},{nl:"...",en:"..."}] } ],
  examples: [
    {nl: "Dutch sentence.", en: "English translation."},
    {nl: "Second Dutch sentence.", en: "Second translation."}
    // 2–3 general examples shown at bottom of card
  ]
}
```

**Key rule:** every `examples` array (in forms, synonyms, antonyms, and the top-level array)
must have **at least 2 entries**. Clicking a form/synonym/antonym pill opens a mini-card showing
those 2 examples.

---

## Colour coding

| Type | CSS class | Display colour |
|------|-----------|----------------|
| noun | tag-noun | blue |
| verb | tag-verb | green |
| adj/adv | tag-adj | yellow/amber |
| preposition | tag-prep | red/pink |
| conjunction | tag-conj | orange |
| expression | tag-excl | light green |

---

## Known issues in dierentuin-lesson.html (beyond the quiz bug)

- `Object.assign(tokenMap, extra)` is called but `tokenMap` was built with `Object.keys(words)`
  loop — if `words` has a syntax error above, this silently maps nothing.
- Audio sync uses segment-level timestamps (one timestamp per paragraph), not word-level.
  This is fine for now but could be improved.
- Not all story words have cards. Missing: `gelach`, `vertel`, `misschien`, `voorbij`,
  `eindelijk`, `linksaf`, `rechtsaf`, `grappig`, `wangetjes`, `leeg`, `liedje`, `dichtbij`,
  `aaien`, `leven`, `gebeuren`, `rietje`, `tuinslangetje`, `grappigs`, `bevroren`
- The side panel (word card beside story) works on desktop but needs testing on mobile.

---

## LeerVlaams design notes (from inspecting the live site)

- Mobile-first responsive layout
- Grammar menu: Verbs, Connectors, Pronouns, Adjectives, Determiners, Prepositions
- Topics menu: emoji-labelled (Numbers & Time 🔢, Phrases 💬, Space 🌌, Sea 🌊…)
- Three view modes: Cards | Table | Exercises
- Settings: Theme (Office/Kids), Difficulty (Simple/Natural)
- Text-to-speech: 🔊 button → `window.speechSynthesis`, prefers `nl-BE`
- No external JS frameworks visible — appears to be vanilla JS + CSS
- Built from source by a Python script that inlines assets
- Existing CLAUDE.md at repo root describes the build system in detail — **read it first**
  before touching the build pipeline

---

## Suggested first Claude Code session

1. `git clone https://github.com/dhruv3k/website.git && cd website`
2. Read `CLAUDE.md` (repo root) to understand the build system
3. Read `LeerVlaams_v3/flemish/index.html` structure
4. Fix the quiz bug in the local `dierentuin-lesson.html`
5. Create `LeerVlaams_v3/flemish/lessons/` folder structure
6. Extract `lesson.css` and `lesson-core.js` from the fixed `dierentuin-lesson.html`
7. Build `lessons/dierentuin/index.html` that loads shared files + episode files
8. Add a 🎧 Listening tab to LeerVlaams linking to the lesson
9. `git add . && git commit -m "Add Ketnet Junior listening lessons" && git push`
10. Verify at https://dhruv3k.github.io/website/LeerVlaams_v3/flemish/index.html
