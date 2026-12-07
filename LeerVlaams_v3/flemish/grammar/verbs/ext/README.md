# Verb extension data (inlined into index.html by `tools/inline_verb_ext.py`)

Files here are plain JS, loaded before the verbs tab. One file per writer, never edit another writer's file.

## New columns (added after `participle`)
| key | label | ik-form example |
|---|---|---|
| `perfect` | perfectum | heb gewerkt / ben gegaan |
| `pluperfect` | plusquamperfectum | had gewerkt / was gegaan |
| `future` | future (zal) | zal werken |
| `conditional` | conditional (zou) | zou werken |
| `imperative` | imperative | werk! (modals and worden: "—") |

Forms are derived automatically by the app from `aux`, `participle`, `nl`, `ik`. Give `forms: {...}` overrides only when derivation would be wrong (e.g. zijn → imperative "wees!").

## File formats
```js
// extcols_<part>.js: sentences for the 5 new columns of EXISTING verbs
window.VERB_EXT = window.VERB_EXT || {};
VERB_EXT["werken"] = {
  sentences: {
    perfect:     { office: { simple: [s, s], natural: [s, s] }, kids: { simple: [s, s], natural: [s, s] } },
    pluperfect:  { ... }, future: { ... }, conditional: { ... }, imperative: { ... }
  }
};

// newverbs_<part>.js: complete NEW verbs (same shape as existing verbs in index.html)
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  { cat: "Daily Life", en: "to eat", nl: "eten", emoji: "🍽️",
    ik: "eet", jij: "eet", hij: "eet", pastIk: "at", pastRest: "aten",
    participle: "gegeten", aux: "hebben", pp: "wordt gegeten", pp2: "werd gegeten",
    sentences: { infinitive, ik_pres, jij_pres, hij_pres, ik_past, rest_past, participle,
                 perfect, pluperfect, future, conditional, imperative, passive_pres, passive_past } }
]);
```
`s` = `{ nl: "…", en: "…", tags: [...], visuals: ["emoji", ...] }`. Not applicable: `{ nl: "—", en: "Not applicable", tags: [], visuals: [] }` (all 8 slots), e.g. passive of intransitive verbs or the imperative of modals.

## Sentence rules (same as the existing data, see root CLAUDE.md "Sentence quality rules")
- The sentence must actually USE the cell's form: perfect cells use heb/hebt/heeft/ben/bent/is… + participle (participle at the END of the clause); pluperfect had/was…; future zal/zult/zullen + infinitive at the end; conditional zou/zouden + infinitive at the end; imperative starts with the stem ("Werk vandaag thuis!", "Wees voorzichtig!"). Vary the subjects.
- **simple**: 6–9 words, naturally includes one object or indefinite pronoun (hem, haar, ons, iemand, niemand, iets, niets…).
- **natural**: 10–15 words, includes a connector (omdat, maar, terwijl, dus, want, hoewel) AND a comparative or superlative. Watch word order: verb-final after omdat/terwijl/hoewel; no inversion after want/maar/dus.
- tags: connector words used (e.g. "omdat", "want", "maar", "dus", "terwijl", "hoewel") plus "comparative" when present, plus the pronoun if one is used (copy the existing tag vocabulary in index.html).
- visuals: 1–5 emojis in sentence word order. Never add ❌ (the app adds it for negations).
- **office** theme: characters Lars, Lotte, Thomas in a Ghent/Antwerp/Brussels tech company. **kids** theme: use the kids names exactly as the existing kids sentences in index.html do (check them first: the app's default cast may be Krish / Strea / Hanu, not the names in CLAUDE.md), village/school context.
- Verb-specific, natural, correct Flemish/standard Dutch. No templated sentences.
