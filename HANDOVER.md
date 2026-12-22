# LeerVlaams: handover (2026-12-22)

For the next Claude Code session or developer. Read this first. Then read `CLAUDE.md` (the top
"UPDATE" sections; the rest is older background) and `lessons/CLAUDE.md` if you work on the lessons.

## 1. Where things stand

The live site deploys automatically from `main` via GitHub Pages (repo `dhruv3k/website`), about
1 minute after a push.
- App: https://dhruv3k.github.io/website/LeerVlaams_v3/flemish/index.html
- Lessons: https://dhruv3k.github.io/website/lessons/<name>/index.html for dierentuin, kermis,
  bad, bos and lede.

What the app has now (latest commit `1123234`):
- **Verbs tab:**
  - 1,516 verbs (the full verb index of dutchfluency.com, facts only), 14 columns, including
    perfectum, plusquamperfectum, zal, zou and imperative.
  - Group by: Difficulty (A1–C1), Most used (top 100/200/500/all), A–Z, Verb type, Body part, Theme.
    Search matches the infinitive, any form or the English.
  - Sentences:

    | Verbs | Sentences |
    |---|---|
    | 68 hand-made verbs | 8 sentences per form (office/kids × simple/natural) |
    | 135 more top-200 verbs | 1 simple sentence per form (`top200_sentences_01..10.js`) |
    | The other 1,313 verbs | 1 simple sentence per form (`sentences_11..106.js`, added 2026-12-22) |

    Total 19,458 sentence lines; every verb has at least an infinitive example. Forms that don't exist
    in practice ("—") have no sentence.
- **Cards view** follows the same Group-by bar and search as the table (100 cards at a time).
- **UI redesign** (`js/features/ui-shell.js`): light calm look + dark mode (Auto/Light/Dark in ⚙️), Home
  screen with tiles, navigator sheet (Ctrl+K), bottom tab bar on phones, compact rows/cards (examples open on tap).
- **21 grammar and topic tabs** (Nouns now has its button in the Grammar menu): every word has its de/het forms (article, plural, diminutive;
  adjective inflection and comparison; de/het determiner forms).
- **⚙️ View: Full / Compact** (default Full, remembered). Compact means dense practice tables
  (FormPractice): pick any columns or presets, hide answers, tap to reveal, ✓/✗ counter, shuffle.
  Tap a form to see one example sentence.
- **Exercises:** ⬅ Previous / Next ➡ / ⏭ New question. Refresh keeps the tab and sub-view
  (`#hash` + localStorage).
- **🎧 Listening tab:**
  - 4 Ketnet Junior "Kaatje Luisterverhalen" lessons (word-level karaoke, sticky video, word cards,
    sentence builder, bilingual quiz) and 1 reading lesson (Lede station sign).
  - "Naar de bergen" is skipped on purpose: YouTube's upload of it contains the zoo episode.

## 2. How the app is built (important: there is NO old build script)

`LeerVlaams_v3/flemish/index.html` (3.8 MB) is the shipped file and the base source. Everything new
lives in separate files and is inlined by one tool:

```bash
python LeerVlaams_v3/flemish/tools/inline_ext.py               # rebuild the 3 blocks in index.html
python LeerVlaams_v3/flemish/tools/inline_ext.py --out _t.html # test copy (in the flemish folder), delete after
```

| Marker block in index.html | Source files | Contents |
|---|---|---|
| `VERB_EXT` | `grammar/verbs/ext/*.js` | `allverbs.js` (VERB_INDEX, generated), extra columns/verbs for the hand-made set, `top200_sentences_NN.js` |
| `MINI_EXT` | `grammar/mini/ext/forms_*.js` | de/het + forms per word (spec: README in that folder) |
| `FEATURES` | `js/features/*.js` | `app-plus.js` (view switch, exercise history, tab memory), `form-practice.js`, `mini-plus.js`, `verbs-plus.js` (contracts: README in that folder) |

Rules:
- Edit the source files, never the generated blocks in index.html, then re-run `inline_ext.py`.
- Files starting with `_` are not inlined, so use that prefix for test fixtures.

**Verb pipeline** (`LeerVlaams_v3/flemish/tools/verbs/`, details in its README.md):
1. `verbs_source.json` is the verb list. Its tags come from `tags_1..5.tsv` (English, level,
   flags, body part, emoji), irregular forms from `irregular.tsv`, and frequency ranks
   from `ranks.tsv`.
2. `python conjugate.py` writes `grammar/verbs/ext/allverbs.js`. Use `--check` to compare against
   the 68 hand-made verbs, and `--show <verb> …` to print forms.
3. Conjugation fixes go into `conjugate.py`, not into allverbs.js. It has these tables:
   `IRREGULAR_EXTRA`, `REGULAR_FORCE`, `OVERRIDES`, `NO_PASSIVE`, `NO_IMPERATIVE`, `IMPERSONAL` and
   `STRESSED` (-eren/-elen verbs with stress, e.g. proberen → probeer).
4. `python check_sentences.py [--clean]` checks every sentence file against the current forms.
5. `python make_sentence_jobs.py --list | --level A2 | --all` creates job files for verbs still
   without sentences.

## 3. Verb sentences: how they were made (done 2026-12-22)

All 1,313 remaining verbs got one simple sentence per form in two waves of parallel agents
(A1–B1: jobs 11–54; B2–C1: jobs 55–106), one agent per `sentjobs/job_NN.tsv` (14 verbs each). The
writer prompt is the one in `tools/verbs/README.md` plus: impersonal passives are allowed for verbs
without an object. ~60k tokens per agent, ~6M in total.

After each wave every reported form correction went into `conjugate.py` (new tables `SEP_INSEP`,
`STEM_FORCE`, `AUX_FORCE`, many `NO_IMPERATIVE` / `NO_PASSIVE` / `IMPERSONAL` entries, spelling rules for
-uw/-x stems, ë in creëren, -sh stems), then `conjugate.py` + `check_sentences.py --clean`.
Review of a seeded 60-sentence sample per wave: wave 1 had 3/60 errors, wave 2 had 2/60 (all fixed).

To add or redo sentences for a verb: delete its lines from the sentence files, run
`make_sentence_jobs.py --list` / `--level`, and use the same prompt.

## 4. Open items

- **Video in git history:** purged on 2026-12-22 (history rewritten with filter-branch, force-pushed).
  Commit hashes before that date changed. Old clones must be re-cloned.
- **Duplicate keys:** pronouns that appear in two sections ("haar", "ons", "jullie", "zij", "je")
  share one MINI_EXT entry, because keys are the word itself.
- **Numbers tab:** compact mode shows many columns (mixed word types). The column chips narrow it.
- **Light verbs:** the 1,448 added verbs have `cat: null`; the Theme grouping only covers the 68
  hand-made verbs. (Cards view now shows all verbs via the other groupings.)
- **Exercise scores:** only the first Check of a question counts (by design since this update).
- **Episode 4 ("Naar de bergen"):** waiting for a correct upload.
- **Page size:** index.html is now ~5.6 MB (sentences). Still opens from disk; headless tests are slower.
- **Sentence quality:** generated, ~3–5% of lines may be unidiomatic (see review). Fix in the
  sentence files directly, then run `check_sentences.py` and `inline_ext.py`.

## 5. Testing recipe (Windows, headless Edge, no Node installed)

```bash
python LeerVlaams_v3/flemish/tools/inline_ext.py --out _t.html   # then inject a <script> before </body>
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu \
  --user-data-dir="<fresh temp dir>" --virtual-time-budget=6000 --dump-dom "file:///…/_t.html"
```
- In the injected script, wait for `load` + `setTimeout`, then append a `<pre id=RES>` with the
  results and parse it from the dumped DOM.
- **Always** use your own `--user-data-dir`. **Never** kill msedge processes broadly: the user
  browses with Edge.
- Lesson pages: set `window.LESSON = {}` in the test copy. Video plus `--virtual-time-budget`
  makes headless Edge hang.
- The 3.8 MB page occasionally crashes headless Edge ("Illegal instruction", exit 132). If that
  happens, re-run, or split the checks into one page load each.
- Useful globals: `VerbsPlus.setGroup(group, chips, query)`, `VerbsPlus.stats`,
  `setViewMode('compact'|'full')`, `MINI_EXT_STATS`, `ExHistory`, `FormPractice`.
- Expected values:
  - `VERB_DATA.verbs.length === 1516`
  - Compact Top 100 has 100 rows × 15 columns
  - Tapping werken/perfectum shows a sentence with "gewerkt"
  - Searching "gegaan" finds gaan
  - No `window.onerror`

## 6. Conventions and constraints
- **Copyright:**
  - Never commit downloaded videos (`.gitignore` has `*.mp4`). Lessons play the local file, or
    fall back to the official YouTube embed.
  - From dutchfluency.com only facts are used (verb list, ranks, levels). Never copy its text or
    example sentences.
- **Kids cast:** Krish, Strea and Hanu, as the app's own data uses (not the names in old notes).
  Office cast: Lars, Lotte and Thomas (Ghent/Antwerp/Brussels).
- **Git:** commit or push only when the user asks. End commit messages with
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Agents:** the user likes parallel helper agents for big jobs (up to 50). Give each agent its own
  files and its own scratch folder. Only the integrating session edits index.html (via
  `inline_ext.py`).
