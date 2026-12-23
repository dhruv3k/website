# Feature modules (inlined as the LAST scripts of index.html)

`tools/inline_ext.py` inlines every `js/features/*.js` (sorted by name, files starting with `_`
skipped) between `<!-- FEATURES:START -->` / `<!-- FEATURES:END -->`, just before `</body>`, after
all of the app's own scripts. **Never edit index.html directly**: hook in from your module.

Test: `python tools/inline_ext.py --out _t_<yourname>.html` writes a full copy with all modules and
data inlined. Then load that copy in headless Edge with an injected test script, and delete it
afterwards. Always pass your own `--user-data-dir` and never kill msedge processes you didn't start:
`"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --user-data-dir="<own temp dir>" --virtual-time-budget=4000 --dump-dom "file:///…/_t_<name>.html"`
(if it hangs from Bash, run it from PowerShell).

## What the app already provides (global)
- `APP` {theme 'office'|'kids', difficulty 'simple'|'natural', …}; events `app:themechange`,
  `app:diffchange`; `saveJSON(key,val)`, `loadJSON(key,fallback)` (localStorage helpers).
- **Verbs:** `VERB_DATA.verbs` (68 verb objects), `V_COLS` (14 `{key,label,cls}`),
  `vGetForm(verb,key)`, `vGetSents(verb,key)` (array of {nl,en,…} for the current theme/difficulty),
  `renderVerbs()`, `setVerbView('cards'|'table'|'exercises')`, `pickVerbExercise()`,
  `nextVerbExercise()`, `verbExerciseScore`, `onExerciseAnswered(correct)`.
  DOM: `#tab-verbs`, `#verb-table-view`, `#verb-card-view`, `#verb-exercise-view`,
  `#verb-exercise-card`, category picker.
- **Mini tabs (20):** `MINI_TABS[tab] = {title, story?, sections:[{heading,note,items:[{emoji,nl,en,sentences}]}], dialogue?}`,
  `renderMiniTab(tab)` (DOM `#mini-container-<tab>`, `#mini-vocab-<tab>`, `#mini-exercise-<tab>`,
  `#mini-exercise-card-<tab>`), `toggleMiniView(tab,'vocab'|'exercises')`, `pickMiniExercise(tab)`,
  `nextMiniExercise(tab)`, `resolveMiniSentences(item)`.
- **Shared UI:** `buildSentenceCard`, `speakBtnHtml(text)`, `substituteNames(text)`,
  `highlightSentence(text)`, `buildBlankExercise(sentence, answer, cellId, promptLabel, en)`,
  `checkBlankExercise(cellId, answer)`, `revealBlankExercise(cellId, answer)`, and the global `let`
  `activeExerciseUpdater` (assignable by name from your script).
- **Tabs:** buttons `.tab-btn[data-tab=X]`, panels `#tab-X` (`.active`), menus Grammar/Topics/⚙️
  Settings (`#settings-menu`, `.ctrl-btn`, `.ctrl-label`, `.ctrl-sep`).
- Global function declarations can be wrapped: `const orig = window.renderMiniTab;
  window.renderMiniTab = function (t) { … orig(t) … }`. Existing code and inline `onclick` handlers
  then call your wrapper.

## Contracts between modules (load order = file name order)
### app-plus.js (owner: UI-C), loads first
- `APP.viewMode` = 'full' | 'compact'. `const DEFAULT_VIEW_MODE = 'full'`. Persisted in localStorage
  `leervlaams_view`. Toggles `body.compact`. After a change it dispatches
  `document.dispatchEvent(new Event('app:viewmodechange'))`. It injects `View: 📖 Full | ⚡ Compact`
  buttons into `#settings-menu`.
- Exercise history: ⬅ Previous / Next ➡ / ⏭ New question for the Verbs and mini exercises (wraps
  `nextVerbExercise`, `nextMiniExercise`, `checkBlankExercise`, `revealBlankExercise`).
- Tab persistence: hash `#tab`, plus localStorage `leervlaams_tab` and `leervlaams_subview` (wraps
  `setVerbView`, `toggleMiniView`, and listens to `.tab-btn` clicks). It restores on load.

### form-practice.js (owner: UI-B), shared table and practice widget
```js
const fp = FormPractice.create({
  id: 'verbs',                       // persistence key: localStorage 'leervlaams_fp_<id>' (selected cols, hidden cols, hide-all)
  container: element,                // FormPractice renders controls + table inside it
  rowHeader: 'Verb',                 // label of the first (sticky) column
  columns: [{ key, label, note }],   // all columns in display order
  presets: [{ label, keys: [...] }], // optional one-tap column sets
  getRows: () => [{ id, head /*html*/, sub /*text, e.g. English*/, cells: { [colKey]: text } }],
  onCellTap: (rowId, colKey) => html | null,  // detail HTML shown in a full-width row under the row
  emptyText: 'No words'              // optional
});
fp.render();        // re-read getRows() and redraw (call after filters, search or theme change)
fp.destroy();
```
It shows column chips (multi-select, "All" resets), presets, 👁 Hide answers (global) plus a
per-column hide (tap the header), tap to reveal, ✓/✗ self-check with a "n / m known" counter,
🔀 Shuffle, ↺ Reset, and a sticky first column. It renders in chunks (first 150 rows, then
"Show more"). Cells whose text is "—" stay greyed and are never hidden.
Layout: one row of two dropdowns (`.fp-dd`): 🎯 Practise ▾ (All forms + presets, shortened at " (" with the full
label as a tooltip) and Columns ▾ (single columns, "3 of 14"), then the tools. Presets add up (Present + Past = both
column sets; a preset is "on" when all its columns are selected; switching one off keeps columns another "on" preset
needs; "+ more" when extra columns are selected). The hide button says what a tap does: "🙈 Hide forms to test
yourself" / "👁 Show all forms" (also clears single hidden columns); "↺ Clear ✓/✗" appears once there are marks.
English hidden (`state.hideEn`, read from the global ⚙️ English setting, localStorage `leervlaams_hide_en`; every
table re-renders on `app:hideenchange`): blurs the English under each word and in opened sentences
(`.fp-sub`, `.mp-en`, `.vp-sent-en`; tap one to reveal it) and hides an "English" column. No per-table button.

### mini-plus.js (owner: UI-B)
`mergeMiniExtensions()` (MINI_EXT → items, field `item.forms`), the full-view forms line and de/het
badge, compact tables plus practice for the 20 tabs via FormPractice. Re-renders on
`app:viewmodechange`. `mergeMiniAdditions()` first appends new items/sections from `MINI_ADD`
(grammar/mini/ext/add_*.js, validated by `tools/check_mini_add.py`) and adds their sentences to search.
Compact columns: a pos gets its own columns when common enough; de/het (det) columns only when ≥ 6 words (and ≥ 20 %) really
change (deze/dit), otherwise only words that change get "onze (de) · ons (het)" in the one Forms / note column (Pronouns);
mijn, zijn, hun … show just their note.
Any column filled for fewer than 25 % of a tab's words is dropped; its values move into the line under the word
("ptc. gewacht", "pl. …"). No columns left → English is the quiz column (Prepositions, Connectors, Phrases).
Tapping a form cell shows sentences that contain exactly that form (`formsToFind`: "de kat", plural, diminutive,
the inflected adjective before a noun, comparatief, superlatief(e), "deze"/"al de" …): the word's own sentences first,
then any sentence in the app (word index over all tabs + verbs, built on first tap), max 8, form marked
(`<mark class="mp-hit">`, `MiniPlus.markForm`); 🔄 Next stays on that form; none → "No example with X yet".
Verbs compact does the same per column (sentences with the exact form first, form marked).
Forms with no sentence anywhere got one written for them: grammar/mini/ext/formsent_*.js (`MINI_FORMSENT`, 951 entries,
checked by tools/check_formsent.py); "auto/wagen"-style alternatives are searched one by one.
Optional per item: `relHtml` (shown under the English on cards) and `relText` (appended to the
compact table's English).

### mini-sort.js, "Arrange by" for Adjectives, Pronouns, Prepositions, Nouns and Determiners (loads after mini-plus)
One shared `mount(tab, cfg, modes, build, opts)`: segmented bar on top of the tab, regroups
`MINI_TABS[tab].sections` in place (same item objects, so taps, exercises and search keep working),
choice in localStorage `leervlaams_arrange_<tab>`.
- Adjectives: Topic | Feeling (pos/neg/neu) | Prefix & suffix | Opposites | Synonyms. In full view,
  Opposites and Synonyms put each pair/cluster in its own box. Sets `item.relHtml/relText` ("↔ klein ≈ enorm")
  from `window.ADJ_META` (grammar/mini/ext/adj_meta.js: feel, pre, suf, opp[{nl,en}], syn[{nl,en}]).
- Pronouns: Type (sections in a fixed order) | Person (ik/jij/u/hij/zij/het/wij/jullie/zij, each with
  subject → object → possessive → mine → reflexive → -self, role badge on each card) | Gender (he / she /
  de-words / het-words / plural / no gender) | Some · Every · No (rows person/thing/place/time/way as a
  4-column some/every/no/any grid with coloured badges, then "… else" and more). Groupings are lists of
  item refs in the file: `'nl'`, `'nl@Section'` or `'nl@Section#en'`; missing refs are skipped and every
  unused item is appended under its type heading.
- Prepositions: Meaning (place / direction / time / means / reason / point of view / expressions where ·
  travel · when, then verbs) | By preposition (one box per word with all its uses: op, op tijd, wachten op …;
  key = first core preposition in the item, last word for "Verbs + Preposition"; boxes > 4 cards span the
  full width) | Pairs (↔ opposites, ≈ same meaning, · look-alikes; a word may sit in two boxes) | Original.
  Badges (place, time, verb + …) in By preposition and Pairs.
- Nouns: Theme | A–Z (letter sections) | de / het | Level (forms.level A1/A2) | Plural (rule: -en, double
  consonant, long vowel, f→v/s→z, -s, -'s, -ën, -eren, irregular, none; computed from forms.word/pl; also a multi-select "Plural" filter row
  that works in every mode and limits the exercises too, saved in `leervlaams_arrange_nouns_filter`) | Diminutive
  (-je/-tje/-pje/-etje/-kje from forms.dim). Every mode but Theme sorts A–Z; level badge on each card.
- Determiners: Meaning (the/this · all/none · a lot/a little · some/several · same/other · which/such) |
  Amount scale (too much → 100% → most → half → a lot → enough → several → a few → a little → 0%, then
  comparing) | de / het (changes · plural only · singular only · never changes) | Countable? (singular
  countable · plural only · uncountable only · both · any noun) | Pairs | Original.
Filters: `mount(..., { filters: [{k, label, values, notes, of}], allItems })` adds chip rows under the bar.
Shared helpers: `index(sections)` → `{find(ref), grouped(spec)}`, `badge(item, label)`.
API: `MiniSort.adjectives` / `.pronouns` / `.prepositions` / `.nouns` / `.determiners` → `{arrange(mode), mode, modes, build}`.

### Boot screen (index.html head)
`#lv-boot` style + script at the top of `<head>`: sets `data-ui` from localStorage before first paint and
hides the body (shows "🦁 LeerVlaams…") until DOMContentLoaded + 80 ms, i.e. after app-plus restored the
saved tab and ui-shell ran, so the old layout / first tab never flashes on reload. Safety net: 15 s.

### verbs-plus.js (owner: UI-A)
Merges `VERB_INDEX` and `VERB_SENT_TSV` into `VERB_DATA.verbs`; adds group-by, chips and search;
builds the compact verb table plus practice via FormPractice; limits the Full table to the selected
verbs; exercises only use verbs that have sentences. Re-renders on `app:viewmodechange`,
`app:themechange` and `app:diffchange`.

### ex-types.js, more exercise types (loads after app-plus)
Picker row in every exercise view (Verbs + 20 word tabs), labelled "Question type": ✍️ Type (original fill-in) · ✅ Choose · 🔍 Mistake ·
🧩 Order · 🔀 Mix, saved in `leervlaams_extype`. Wraps `nextVerbExercise` / `nextMiniExercise` (outside app-plus):
the original generator picks the question (so groups, search and filters still apply), then the card is replaced
and the app-plus history item's `html` is updated after every tap (handlers are delegated, so Previous/Next work).
Score: the history item's `updater`, once per question.
- Choose: blank + English, 4 options, several may be right. Right = original word, an equivalent (je/jij, mijn/m'n…,
  same English in word tabs) or a filled-in sentence that exists elsewhere in the app. Never offered as wrong: the
  same person in another tense (werkt/werkte, werken/werkten, zal/zou…), plurals except after een/het/dit/dat/elk,
  diminutives except after de/deze/die, comparatives/superlatives, near-synonyms (shared English word, ADJ_META syn).
- Mistake: one word replaced by a typical error (d/t, -te/-de for real past forms, regularised irregular verbs,
  open/closed syllable spelling, wrong plural/diminutive) that is not a word anywhere in the app
  (`ExTypes.corpus()`: ~12k words, ~30k sentences). Tap the wrong word → correction + rule.
- Order: ≤ 11 words, no inner comma. Exactly the example = ✅; any other order is shown neutrally and not scored.
If the chosen type can't be made from a question, another question is drawn (the skipped one leaves the history).
Every answer is also announced as `document` event `xt:answer` `{key, correct}` (correct null = another word order, not
scored); the tests build cards with key 'test' and listen to it.

### home-plus.js, ☆ tags + personal Home
`window.Tags` (localStorage `leervlaams_tags` = `{words:[{k,nl,en,emoji,tab}], qs:[{k,key,sent,en,answer,prompt}]}`;
word key `v:<verb nl>` or `m:<tab>:<item nl>`). A MutationObserver adds ☆ to word cards, verb rows (full table) and
every exercise card (☆ Tag, question = `ExTypes.source(key)`); word-links' popup calls `Tags.starHtml(target)`.
`HomePlus.html()` is called by ui-shell's `renderHome()`: word of the day (fixed per date), ⭐ tagged words (tap →
`WordLinks.jump`), ⭐ tagged questions with a fill-in runner on Home (doesn't touch any tab's score). Home order:
hero, Recently opened (`leervlaams_ui_recent`), the sections above, (ux-tests) a 📝 Test yourself card, then every
section as small tiles (Grammar / Topics / Listening, `#ui-home-all`): Home and Learn are one page. Bottom bar: see ux-nav.js (Settings = ⚙️ top right).

### ux-dropdowns.js, top panels as dropdowns (all screen sizes)
Verbs: "Group by" → `<select>`, "Show" chips → multi-select dropdown (Select all / Clear), Practise moves into the
same row; search stays. Every mini-sort "Arrange by" → `<select>`, each filter row (Plural …) → multi-select
dropdown with counts. The original buttons stay in the DOM (hidden, `.dd-bar > :not(.dd-row)`) and are clicked by the
dropdowns, so verbs-plus / mini-sort logic and persistence are unchanged; a MutationObserver adds the dropdowns
after each re-render and keeps an open menu open. Shared classes `.dd-select`, `.dd-multi`, `.dd-btn`, `.dd-menu`,
`.dd-item` (also used by form-practice and ex-types). Phones: the fixed header hides while scrolling down.
⚙️ Settings is regrouped into one line per setting (label · segmented toggle) plus a tools row, opening from the
top-right ⚙️ on every screen size (the original buttons are moved, not re-created).

### word-links.js, tap a word → its tiles (loads last)
- Index (`WordLinks.index()`, built on first use, ~25 ms): every verb form (`vGetForm` over `V_COLS`; split separable
  forms like "ging aan" are skipped, helper words heeft/is/wordt/zal… point to their own verb) and every MINI_TABS item
  (`miniExerciseWord(nl)`, " / " alternatives, forms word/pl/dim/part/ord, adjective -e/comp/sup) → targets
  `{kind:'verb', vi}` | `{kind:'mini', tab, item}`. Phrases up to 6 words ("op tijd", "dank je wel").
- Wraps `highlightSentence` (every sentence card, dialogue, search result, compact sentence) and `buildBlankExercise`
  (links only; the blank is never a link): `<span class="wl" data-w="key" tabindex="0">`. Mini tabs drawn before it
  loaded are re-rendered once when first shown.
- Tap → popup (capture-phase click, so covers / dialogue lines / compact rows don't react) → Go: `history.replaceState
  ({wl:{k:'spot', tab, sub, y, vg}})` + `pushState({wl:{k:'target', …}})`. `popstate` restores the spot exactly (tab,
  sub-view without drawing a new exercise, Verbs group/chips/search, scroll); the ⬅ Back pill calls `history.back()`.
- Uses `VerbsPlus.focus(vi)` (shows and returns the verb's row, widening the group when the chips hide it) and
  `MiniPlus.instances[tab]` (compact rows, best effort within the drawn rows).

### ui-shell.js (2026-12-22 redesign), loads after mini-plus
Light/dark design layer over all other CSS (its `<style id="ui-shell-style">` is re-appended on load so it
stays last). Dark mode: `html[data-ui="dark"|"light"]` from localStorage `leervlaams_ui`
('auto' follows the system; `data-theme` stays reserved for Office/Kids). Shell: brand → Home,
section button → navigator sheet (`UiShell.openNav()`, also Ctrl+K or /), bottom tab bar under 720px.
Home = `#tab-start` with a hidden `.tab-btn[data-tab="start"]`, so app-plus restores `#start`; new
visitors start there. The old Grammar/Topics drawer buttons are hidden (`.ui-old-nav`) but their `.tab-btn`s
still do the switching: navigate with `UiShell.go(tab)` (= clicking that button). `#settings-menu` is moved
to `<body>` (the header's backdrop-filter would trap a fixed child). Compact cells/cards: CSS `:has()` hides
an example until its `.cell-cover` is gone.

### ux-nav.js, bottom bar + Layout + search sheet (loads after ux-dropdowns)
- Bottom bar on every screen size (phones full width, wider screens a floating bar): 🏠 Home (dashboard + all sections) ·
  📖 Vocabulary · 🎯 Practice · 🔍 Search. Vocabulary / Practice switch the current page's view (`setVerbView`,
  `toggleMiniView`); on Home / Listening they open the last word page (`leervlaams_ui_last`). The in-page
  Cards/Table/Exercises and Vocabulary/Exercises toggles are hidden (still in the DOM). Active button = current view
  (re-synced on tab/view changes and whenever ui-shell re-marks its buttons).
- ⚙️ Settings › Layout 🃏 Cards / 📊 Table: app-plus' View Full/Compact buttons relabelled (Full = Cards, Compact =
  Table), one global choice; on `app:viewmodechange` Verbs follows (`setVerbView('cards'|'table')`) while its word list
  is shown. No per-page Layout dropdown.
- ⚙️ Settings › English 🦁 Show / 🙈 Hide (`.lv-en-line`, added after Layout): localStorage `leervlaams_hide_en`,
  event `app:hideenchange` (form-practice tables re-render), `body.lv-noen` blurs `.card-en`, `.tvc-en` and a story's
  English paragraph; tap a blurred line to reveal it.
- Search: `#lv-search` sheet (also `toggleSearchBar`, the Home button): Words = WordLinks index (any form: ging → gaan,
  English too; tap → `WordLinks.jump`), Sentences = `ALL_SENTENCES`, whole-word match. The header 🔍 / `#search-wrap`
  are hidden; the Verbs search box only shows while it holds a query (e.g. after a jump).
- Tidying: colour legends hidden; 🔊 sits top-left on cards and at the right edge of compact word cells; every
  dropdown shows its label (`.dd-k`) on phones too.
- API: `UxNav = {sync, showVocab, showPractice, openSearch, closeSearch, searchWords}`.

### ux-tests.js, levels + Level filter + 20-question tests
- Levels: `verb.lvl` (A1–C1), nouns `forms.level`, others `item.level` from grammar/mini/ext/levels_*.js (MINI_LEVELS).
- Level ▾ (multi-select, `.lt-multi`, localStorage `leervlaams_levels`, [] = all) in every practice row (before
  Question type); wraps `pickVerbExercise` / `pickMiniExercise` (sparse verbs array / filtered section copies), so
  ordinary exercises and tests only use the chosen levels.
- 📝 Test · 20 questions (practice row; Home card = every section): sheet `#lt-ov`. A test = 20 questions, the
  categories taken in turn (page sections; Verbs: Present, Past, Perfect, Future & conditional, Imperative, Passive,
  Infinitive; mixed: one per page) and the types 5 × ✍️ Type / ✅ Choose / 🔍 Mistake / 🧩 Order (`ExTypes.build`; Type
  stands in when a type can't be made). Tests 1–5 are seeded from page + levels + theme/difficulty (Math.random is
  swapped for the seeded generator while building), so retakes are identical; best score in `leervlaams_tests`.
  🎲 = unseeded. Type questions score through `activeExerciseUpdater` (restored on close); Reveal or Skip = wrong;
  results by type, by category and a list of missed sentences.
- API: `UxTests = {levels, setLevels, makeTest(scope, seed), categories(scope), open(scope), levelOfItem, levelOfVerb}`,
  scope = 'verbs' | 'mini:<tab>' | 'all'.
