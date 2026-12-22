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
