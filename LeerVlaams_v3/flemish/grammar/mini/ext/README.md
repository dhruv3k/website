# MINI_EXT: de/het and word forms for the grammar and topic tabs

Inlined by `tools/inline_ext.py` (block `MINI_EXT`) and merged into `MINI_TABS` by
`js/features/mini-plus.js`. One file per writer: `forms_1.js … forms_6.js`. Files starting with `_`
are ignored by the inliner (use them for tests).

The words to cover are in `tools/mini_items.json`: `{ tab: [ {section, nl, en}, … ] }`. The key of
each entry is the item's **exact `nl` string** from that file (copy it character for character, even
if it includes an article or a slash).

```js
window.MINI_EXT = window.MINI_EXT || {};
MINI_EXT.food = Object.assign(MINI_EXT.food || {}, {
  "het restaurant": { pos:"noun", art:"het", word:"restaurant", pl:"restaurants", dim:"restaurantje" },
  "bestellen":      { pos:"verb", part:"besteld", aux:"hebben" },
  "lekker":         { pos:"adj", de:"de lekkere soep", het:"het lekkere brood", een:"een lekker broodje", comp:"lekkerder", sup:"lekkerst" },
});
```

Fields by `pos` (all strings; use null when something doesn't exist):
- `noun`: `art` de|het; `word` without the article; `pl` plural (null if uncountable);
  `dim` diminutive (null if not used). Plural-only nouns: `art:"de"`, word = plural, `pl:null`.
  Optional `level` "A1" | "A2" (CEFR; used by the Nouns tab's Arrange by → Level and shown as a badge).
- `adj` (also colours, adverbs used as adjectives): `de` = "de + adjective-e + a natural de-noun",
  `het` = "het + adjective-e + a natural het-noun", `een` = "een + bare adjective + het-noun"
  (shows the missing -e), `comp`, `sup` (without "het": "grootst"). Indeclinable adjectives (oranje,
  roze, plastic, gratis) show the unchanged form and say so in the noun phrases. No comparison
  (half, dood) → comp/sup null.
- `det` (determiners, possessives, demonstratives that change with de/het): `de` = form + a
  de-noun ("onze tafel", "deze auto", "elke dag"), `het` = form + a het-noun ("ons huis", "dit boek",
  "elk jaar"). For words that don't change (mijn, geen, veel), give both with the same word.
- `pron` (personal, object, reflexive, indefinite pronouns): only `pos`. Optional `note` (≤ 60 chars),
  e.g. "used for het-words: het boek → het / dat".
- `verb`: `part` participle and `aux` hebben|zijn (the full conjugation lives in the Verbs tab).
- `prep`, `conj`, `adv`, `num`, `phrase`, `excl`: only `pos`. For numbers you may add `ord`
  (ordinal: "eerste"). For phrases that contain a noun, add `art` + `word` for the main noun when
  useful ("op kantoor": art "het", word "kantoor").

Quality: correct standard Dutch spelling (plurals: -en / -s / -'s, consonant doubling, vowel
changes: stad → steden, schip → schepen, kind → kinderen, ei → eieren). Diminutives: -je / -tje /
-pje / -etje / -kje (boompje, bloemetje, koninkje). Flemish usage is welcome where the item is
Flemish (de gsm, het kot).

## MINI_ADD: new words and sections (`add_*.js`)

New items for an existing tab go in `add_<topic>.js` files in this folder (same MINI_EXT block).
`js/features/mini-plus.js` (`mergeMiniAdditions`) appends them to the section with that `section`
heading, or creates the section at the end of the tab. An item whose `nl` already exists in the tab is
skipped. The payload between `concat(` and the final `);` must be **strict JSON** (double quotes, no
trailing commas, no comments), so `python tools/check_mini_add.py` can validate it.

```js
window.MINI_ADD = (window.MINI_ADD || []).concat([
  { "tab": "adjectives", "section": "Taste & Smell", "note": "", "items": [
    { "emoji": "🍬", "nl": "zoet", "en": "sweet",
      "forms": { "pos": "adj", "de": "de zoete appel", "het": "het zoete gebak", "een": "een zoet gebakje",
                 "comp": "zoeter", "sup": "zoetst" },
      "sentences": [
        { "nl": "Deze appel is heel zoet.", "en": "This apple is very sweet.", "tags": [], "visuals": ["🍎","🍬"] },
        { "nl": "Strea vindt aardbeien zoeter dan kersen, maar ze eet ze allebei graag.",
          "en": "Strea thinks strawberries are sweeter than cherries, but she likes eating both.",
          "tags": ["comparative","maar"], "visuals": ["👧","🍓","🍒"] } ] }
  ]}
]);
```
- `forms` follows the MINI_EXT field rules above (pos adj/det/prep/phrase/excl/adv …).
- Two sentences per item: 1) simple, 6–9 words; 2) natural, 10–15 words with a connector, and a
  comparative where it fits. Each sentence must contain the item's word (for the fill-in exercise).
- Cast: office Lars / Lotte / Thomas (Ghent tech company), kids Krish / Strea / Hanu.
- `tags`: connectors and pronouns that occur (omdat, maar, dus, je, iets …) and "comparative".
- `visuals`: 1–5 emojis in sentence order; never add ❌ (added automatically for negation).

## formsent_*.js: example sentences for one form (MINI_FORMSENT)
Compact view: tapping a form cell (plural, diminutive, "de kat", "het grote huis", comparatief, superlatief …)
shows sentences that contain exactly that form. Where the app had none, `formsent_*.js` adds them:
```js
window.MINI_FORMSENT = (window.MINI_FORMSENT || []).concat([
  {"tab": "nouns", "item": "de man", "col": "dim", "must": "mannetje", "nl": "…", "en": "…"},
  {"tab": "…", "item": "…", "col": "…", "must": "…", "skip": true, "reason": "plural not used"}
]);
```
`tab` + `item` (the item's `nl`) + `col` (art | pl | dim | de | het | een | comp | sup) identify the form; `must` is
the exact text the sentence contains (article + noun for `art`, the whole phrase for de/het/een, `<sup>e` or
`het <sup>` for sup). These sentences are used only for that form lookup (not on the cards or in exercises).
Check: `python tools/check_formsent.py` (strict JSON, form present, 4–16 words); with a batch JSON it also checks
coverage. To find forms that still have no sentence, tap-test every form cell (scratch test t26).

## levels_*.js: CEFR level for every word (MINI_LEVELS)
`window.MINI_LEVELS = Object.assign(window.MINI_LEVELS || {}, { "<tab>": { "<item nl, verbatim>": "A1" | "A2" | "B1" | "B2" } });`
One entry per item of every tab except Nouns (nouns keep `forms.level`). ux-tests.js copies it to `item.level` at load;
the Level filter and the tests read `forms.level || item.level` (verbs: `verb.lvl`). An item listed twice in a tab
with the same nl shares one level. A new word without an entry has no level and is left out when a level is chosen.
