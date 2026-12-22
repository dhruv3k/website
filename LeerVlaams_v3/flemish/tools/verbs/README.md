# Verb data pipeline (1,516 verbs)

Source facts: `verbs_source.json` (made by `fetch_list.py` from dutchfluency.com's verb index:
infinitives, their top-100 rank, and the 222 CEFR levels they show). Never copy text or example
sentences from that site, only these facts.

Helper lists: `slice_1..5.txt` (the 1,516 infinitives in 5 alphabetical slices),
`existing_verbs.txt` (the 68 verbs that already have full sentence data in the app).

All TSV files: UTF-8, tab-separated, a header line, one verb per line, no quotes.

## ranks.tsv  (agent: ranks)
`rank	inf	est`
- Exactly 200 lines. Ranks 1–100 = the site's `top100` order (est 0).
- Ranks 101–200: the next most frequent everyday verbs (est 1), chosen ONLY from `verbs_source.json`,
  favouring A1/A2 and very common verbs. No duplicates.

## tags_N.tsv  (agents: tags 1–5, one per slice)
`inf	en	level	lvlEst	flags	body	emoji`
- `en`: short English meaning(s), e.g. `to arrive; to gain weight`. Max ~40 chars.
- `level`: A1 | A2 | B1 | B2 | C1. If `verbs_source.json` gives a level, copy it and set `lvlEst` 0,
  otherwise estimate and set `lvlEst` 1.
- `flags`: comma list, possibly empty:
  - `sep:<prefix>`: separable, with the separable prefix exactly (sep:aan, sep:op, sep:terug,
    sep:schoon …). For compounds with two prefixes or a noun/adjective prefix use the full
    separable part (sep:kennis for kennismaken, sep:kapot for kapotmaken).
  - `insep`: inseparable prefix (be-, ge-, her-, ont-, ver-, er-, or stressed-on-the-stem
    door-/onder-/over-/om-/voor-/achter-/mis-/weer- verbs like ondernemen, overleven, voorkomen
    "to prevent"). If the verb is both (voorkomen = occur [sep] / prevent [insep]), pick the more
    common meaning and mention the other in `en`.
  - `zijn` (perfect with zijn) or `zijnhebben` (both, e.g. lopen, fietsen, vergeten).
  - `refl`: normally reflexive (zich vergissen, zich herinneren).
  - `modal`: kunnen, moeten, mogen, willen, zullen, hoeven.
  - `irr`: strong or irregular (vowel change or irregular past/participle).
- `body`: the body part mainly used: eyes | ears | mouth | hands | feet | head | body | none.
  eyes = kijken, zien, lezen…; ears = horen, luisteren; mouth = eten, praten, zingen, kussen;
  hands = pakken, schrijven, gooien; feet = lopen, fietsen, springen, trappen; head = denken,
  weten, onthouden, dromen (mind); body = zitten, liggen, zwemmen, dansen, wassen; none = abstract
  (gebeuren, kosten, bestaan).
- `emoji`: one fitting emoji.

## irregular.tsv  (agent: irregular)
`inf	ik	pastSg	pastPl	participle	aux`
- Every strong, mixed or irregular verb that appears in `verbs_source.json` **as a base verb**
  (komen, gaan, zijn, hebben, kunnen, brengen, denken, zoeken, kopen, vragen, lachen, …), plus every
  verb from the list whose irregular base is NOT itself in the list (beginnen, vergeten, bederven,
  ontginnen, …). The conjugator derives compounds of a listed base automatically (aankomen ←
  komen, bekijken ← kijken, vertrekken ← trekken), so don't list those.
- `ik` = present 1st person (e.g. `kom`, `ben`, `heb`, `kan`, `ga`). `pastSg` = ik/hij past,
  `pastPl` = wij past, `participle` = the past participle (gekomen), `aux` = hebben | zijn | hebben/zijn.
- Also include verbs that are regular in the past but irregular elsewhere (e.g. `vragen`: past
  vroeg/vroegen or vraagde; give the standard: vroeg, vroegen, gevraagd).

## Generated: `grammar/verbs/ext/allverbs.js`  (made by `conjugate.py`; owner: me)
```js
window.VERB_INDEX = [
  { nl:"aankomen", en:"to arrive", emoji:"🛬", lvl:"A2", lvlEst:1, rank:null, rankEst:0,
    flags:["sep:aan","zijn","irr"], body:"feet",
    ik:"kom aan", jij:"komt aan", hij:"komt aan", pastIk:"kwam aan", pastRest:"kwamen aan",
    participle:"aangekomen", aux:"zijn", pp:"—", pp2:"—",
    forms:{ perfect:"ben aangekomen", pluperfect:"was aangekomen", future:"zal aankomen",
            conditional:"zou aankomen", imperative:"kom aan!" } },
  …1516 rows
];
```

## top200_sentences_NN.js  (agents: sentences 1–10)
`grammar/verbs/ext/top200_sentences_NN.js`:
```js
window.VERB_SENT_TSV = (window.VERB_SENT_TSV || []).concat([
  "laten\tinfinitive\tWij laten de hond elke avond uit.\tWe walk the dog every evening.",
  "laten\tik_pres\tIk laat de deur open.\tI leave the door open.",
  …
]);
```
- One line per verb × column key, 14 keys: infinitive ik_pres jij_pres hij_pres ik_past rest_past
  participle perfect pluperfect future conditional imperative passive_pres passive_past.
- The sentence MUST contain the exact form from `allverbs.js` for that column. Use wij/jullie/zij
  for infinitive, plural forms for rest_past, and a heeft/is + participle sentence for participle.
  Separable forms may be split ("laat … uit").
- If the form is "—" (no passive, no imperative), leave that line out.
- Simple: 5–9 words, everyday Flemish context, A1–A2 vocabulary. Names: Lars, Lotte, Thomas
  (office) or Krish, Strea, Hanu (kids), or none. No ❌ emoji, no tags.

## sentences_NN.js  (jobs 11–106, 2026-12-22)
Same format as `top200_sentences_NN.js`, one simple sentence per verb × form for every verb outside the
68 hand-made + top-200 sets. Made with `make_sentence_jobs.py` (job files in `sentjobs/`), one agent per
job. Passives of verbs without an object may be impersonal ("Er wordt hier veel gefietst.").

## conjugate.py correction tables
- `IRREGULAR_EXTRA`: strong verbs missing from irregular.tsv. `REGULAR_FORCE`: regular verbs that look strong (ontmoeten).
- `SEP_INSEP`: separable verbs whose base has an inseparable prefix (voorbereiden → voorbereid, terugbetalen → terugbetaald).
- `STEM_FORCE`: stems the spelling rules get wrong: inf → (stem, letter deciding t/d) (overleven, appen, recyclen).
- `AUX_FORCE`: auxiliary corrections (aanvallen takes hebben although vallen takes zijn).
- `NO_IMPERATIVE`, `NO_PASSIVE`, `IMPERSONAL` (no ik/jij form, no imperative/passive), `OVERRIDES` (any single field).
- Spelling rules fixed in code: no vowel doubling before w/x (duw, relax), creëer vs kopieer, -sh stems take t (crashte).
