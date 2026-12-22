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
Layout: with presets, a segmented row (All forms · presets, shortened at " (" with the full label as a
tooltip · Columns ▾). Presets add up (Present + Past = both column sets; a preset is "on" when all its
columns are selected; switching one off keeps columns another "on" preset needs). The column chips fold
away under Columns ▾ (open, and labelled "Custom · n", when a selected column belongs to no "on" preset). Without presets the chips show inline. Tools and the hint share one row.

### mini-plus.js (owner: UI-B)
`mergeMiniExtensions()` (MINI_EXT → items, field `item.forms`), the full-view forms line and de/het
badge, compact tables plus practice for the 20 tabs via FormPractice. Re-renders on
`app:viewmodechange`. `mergeMiniAdditions()` first appends new items/sections from `MINI_ADD`
(grammar/mini/ext/add_*.js, validated by `tools/check_mini_add.py`) and adds their sentences to search.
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
