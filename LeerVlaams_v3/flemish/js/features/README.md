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
tooltip · Columns ▾); the column chips fold away under Columns ▾ (open when the selection matches no
preset, then labelled "Custom · n"). Without presets the chips show inline. Tools and the hint share one row.

### mini-plus.js (owner: UI-B)
`mergeMiniExtensions()` (MINI_EXT → items, field `item.forms`), the full-view forms line and de/het
badge, compact tables plus practice for the 20 tabs via FormPractice. Re-renders on
`app:viewmodechange`. `mergeMiniAdditions()` first appends new items/sections from `MINI_ADD`
(grammar/mini/ext/add_*.js, validated by `tools/check_mini_add.py`) and adds their sentences to search.
Optional per item: `relHtml` (shown under the English on cards) and `relText` (appended to the
compact table's English).

### mini-sort.js, "Arrange by" for Adjectives (loads after mini-plus)
Bar on top of the Adjectives tab: Topic | Feeling (pos/neg/neu) | Prefix & suffix | Opposites | Synonyms.
Regroups `MINI_TABS.adjectives.sections` in place (same item objects, so taps, exercises and search
keep working); choice in localStorage `leervlaams_arrange_adjectives`. In full view, Opposites and
Synonyms put each pair/cluster in its own box. Sets `item.relHtml/relText` ("↔ klein ≈ enorm") from
`window.ADJ_META` (grammar/mini/ext/adj_meta.js: feel, pre, suf, opp[{nl,en}], syn[{nl,en}]).
API: `MiniSort.arrange(mode)`, `MiniSort.mode`.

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
