"""Rule-based Dutch conjugator -> grammar/verbs/ext/allverbs.js (window.VERB_INDEX).

Inputs (all in this folder): verbs_source.json, ranks.tsv, tags_*.tsv, irregular.tsv.
    python conjugate.py            # write ../../grammar/verbs/ext/allverbs.js
    python conjugate.py --check    # compare with the 68 hand-made verbs in index.html, write nothing
    python conjugate.py --show gaan aankomen vertrekken    # print forms for some verbs
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))          # .../flemish
OUT = os.path.join(ROOT, "grammar", "verbs", "ext", "allverbs.js")

INSEP = ["her", "ont", "ver", "be", "ge", "er"]       # never take ge-
DIGRAPHS = ("aa", "ee", "oo", "uu", "ie", "oe", "eu", "ui", "ei", "ij", "au", "ou")
VOWELS = "aeiouyëïéèöü"
KOFSCHIP = set("tkfsp") | {"ch", "x"}
SPECIAL_PRESENT = {  # ik, jij, hij
    "zijn": ("ben", "bent", "is"), "hebben": ("heb", "hebt", "heeft"),
    "kunnen": ("kan", "kunt", "kan"), "willen": ("wil", "wilt", "wil"),
    "zullen": ("zal", "zult", "zal"), "mogen": ("mag", "mag", "mag"),
}
MODALS = {"kunnen", "moeten", "mogen", "willen", "zullen", "hoeven"}
# -eren/-elen verbs whose root has one syllable but stressed -eer/-eel (everything else in that
# group is unstressed: luisteren -> luister, wandelen -> wandel)
STRESSED = {"acteren", "baseren", "oordelen", "blokkeren", "doneren", "forceren", "frustreren",
            "fungeren", "kalmeren", "markeren", "negeren", "noteren", "parkeren", "passeren",
            "pauzeren", "presteren", "proberen", "regeren", "riskeren", "sorteren", "studeren",
            "traceren", "waarderen"}
# extra strong verbs the irregular table misses (prefix + non-standalone strong stem)
IRREGULAR_EXTRA = {
    "verbannen": {"ik": "verban", "pastSg": "verbande", "pastPl": "verbanden", "participle": "verbannen", "aux": "hebben"},
    "vergelijken": {"ik": "vergelijk", "pastSg": "vergeleek", "pastPl": "vergeleken", "participle": "vergeleken", "aux": "hebben"},
}
# regular verbs whose prefix + rest accidentally looks like a strong verb (ont+moeten)
REGULAR_FORCE = {"ontmoeten"}
# separable verbs whose base has an inseparable prefix (voor+bereiden -> voorbereid, no extra ge-)
SEP_INSEP = {"voorbereiden", "afgelasten", "meebewegen", "uitbesteden", "uitverkopen", "terugbetalen"}
# regular stems the spelling rules get wrong: inf -> (written stem, letter that decides t/d)
STEM_FORCE = {"overleven": ("overleef", "v"), "appen": ("app", "p"), "recyclen": ("recycle", "l"),
              "doorweken": ("doorweek", "k"), "monitoren": ("monitor", "r")}
# auxiliary corrections (active verb takes hebben although its base verb takes zijn)
AUX_FORCE = {"aanvallen": "hebben", "aftrekken": "hebben", "aantrekken": "hebben", "ontwijken": "hebben",
             "verblijven": "hebben", "overvallen": "hebben", "lastigvallen": "hebben"}
# verbs with no (normal) imperative / no passive, as reported by the sentence writers
NO_IMPERATIVE = {"bedragen", "lijken", "lukken", "schelen", "smaken", "duren", "bestaan", "betekenen", "kosten",
                 "gebeuren", "regenen", "sneeuwen", "heten", "krijgen", "weten",
                 # sentence writers, waves 2026-12-22
                 "aankunnen", "aantreffen", "behoren", "belanden", "bevatten", "bevinden", "bewonen", "doelen", "doorhebben", "doormaken", "doorweken", "druipen", "dwarrelen", "evolueren", "falen", "flauwvallen", "functioneren", "fungeren", "gelden", "geuren", "gewennen", "glanzen", "glimmen", "glinsteren", "gloeien", "golven", "hellen", "huishouden", "huiveren", "instorten", "kenmerken", "kletteren", "krimpen", "losbarsten", "meekrijgen", "meevallen", "meevoelen", "menen", "moorden", "natregenen", "obsederen", "omkomen", "ontploffen", "opgaan", "opklaren", "overstromen", "overvallen", "rijzen", "ruisen", "sterken", "stilvallen", "stranden", "stuiten", "terechtkomen", "thuishoren", "twinkelen", "uitbarsten", "uitstaan", "uitvallen", "vastlopen", "verbijsteren", "verblijven", "verdampen", "vereisen", "vergaan", "verkeren", "verlammen", "vermissen", "vermoeden", "vermoorden", "verouderen", "verteren", "vervagen", "vervallen", "verwikkelen", "verzuipen", "vloeien", "voorhebben", "wegvallen", "wortelen", "zinken",
                 "aanhebben", "aanstaan", "achterkomen", "afhangen", "aflopen", "arriveren", "balen", "barsten", "bezitten", "blijken", "bloeien", "crashen", "dalen", "dichtgaan", "dienen", "doodgaan", "eruitzien", "interesseren", "kapotgaan", "klokkijken", "lijden", "mislukken", "ontbreken", "opstijgen", "overblijven", "overlijden", "rillen", "slagen", "snappen", "stijgen", "stromen", "struikelen", "tegenvallen", "terugkrijgen", "terugvinden", "terugzien", "toenemen", "uitzien", "vastzitten", "verdrinken", "verschillen", "voorkomen"}
NO_PASSIVE = {"bedragen", "voortleven", "zwijgen", "stilstaan", "uitstaan", "lijken", "bestaan", "betekenen", "duren", "schelen", "kosten", "lukken", "hebben",
              "krijgen", "bevatten", "heten", "zijn", "worden",
              # sentence writers, waves 2026-12-22
              "aankunnen", "aanlopen", "behoren", "bekennen", "doorhebben", "doorslaan", "druipen", "dwalen", "dwarrelen", "falen", "functioneren", "fungeren", "gelden", "geuren", "glanzen", "glimmen", "glinsteren", "glippen", "gloeien", "golven", "grazen", "grijnzen", "grinniken", "hellen", "huishouden", "huiveren", "inspringen", "inzitten", "kletteren", "meekrijgen", "nestelen", "openstaan", "razen", "rinkelen", "ruisen", "schitteren", "stormen", "stralen", "thuishoren", "toeslaan", "twinkelen", "veren", "verkeren", "verwonderen", "vloeien", "voorhebben", "weerzien", "wortelen", "zoemen", "zweven",
              "aanhebben", "aanstaan", "aanvoelen", "aarzelen", "ademhalen", "afhangen", "autorijden", "balen", "bezitten", "blaffen", "bloeien", "blozen", "botsen", "bukken", "doorlopen", "doorrijden", "eruitzien", "interesseren", "klaarstaan", "klimmen", "klokkijken", "knikken", "kruipen", "langslopen", "langsrijden", "leunen", "liegen", "lijden", "meehelpen", "meelopen", "meemaken", "meewerken", "omhoogkijken", "omkijken", "ontbreken", "relaxen", "rillen", "rondkijken", "rondlopen", "rondrennen", "rusten", "ruziemaken", "schijnen", "stressen", "stromen", "terugkrijgen", "trillen", "uitkijken", "uitslapen", "uitzien", "vastzitten", "verschillen", "zonnen", "zoomen"}
# impersonal verbs: no ik-form, no imperative, no passive; perfect shown with 'het/er … is/heeft'
IMPERSONAL = {"gebeuren": "zijn", "kosten": "hebben", "regenen": "hebben", "sneeuwen": "hebben",
              "lukken": "zijn", "smaken": "hebben", "duren": "hebben", "waaien": "hebben",
              "plaatsvinden": "hebben", "voorkomen": None, "bliksemen": "hebben", "donderen": "hebben",
              "ontstaan": "zijn", "verstrijken": "zijn", "misten": "hebben", "lonen": "hebben",
              "misgaan": "zijn", "verlopen": "zijn", "overkomen": "zijn", "bedragen": "hebben"}
# individual corrections reported by reviewers
OVERRIDES = {
    "douchen": {"ik": "douche", "forms.imperative": "douche!"},
}
SPECIAL_IMPERATIVE = {"zijn": "wees!", "hebben": "heb!", "worden": "—"}


def tsv(path):
    if not os.path.exists(path):
        return []
    lines = io.open(path, encoding="utf-8-sig").read().splitlines()
    head = lines[0].split("\t")
    return [dict(zip(head, l.split("\t"))) for l in lines[1:] if l.strip()]


def vowel_groups(s):
    """Count syllable nuclei; Dutch digraphs count once, other vowel pairs (e.g. 'ea') twice."""
    n, i = 0, 0
    while i < len(s):
        if s[i] in VOWELS:
            n += 1
            if s[i:i + 3] in ("eeu", "ieu", "oei", "aai", "ooi"):
                i += 3
                continue
            if s[i:i + 2] in DIGRAPHS:
                i += 2
                continue
        i += 1
    return n


def split_insep(word, allowed=True):
    if not allowed:
        return "", word
    for p in INSEP:
        if word.startswith(p) and len(word) > len(p) + 3 and vowel_groups(word[len(p):]) >= 1:
            return p, word[len(p):]
    return "", word


def regular_stem(inf, insep=False):
    """Return (stem_written, last_letter_before_devoicing). inf is a base verb without separable prefix."""
    if inf in STEM_FORCE:
        return STEM_FORCE[inf]
    pre, root = split_insep(inf, insep)
    if root.endswith("en"):
        s = root[:-2]
    elif root.endswith("n"):
        s = root[:-1]
    else:
        s = root
    s = s.replace("ë", "e").replace("ï", "i") if s.endswith(("ë", "ï")) else s
    underlying = s
    if root in STRESSED:
        s = root[:-4] + ("eer" if root.endswith("eren") else "eel")
        last = s[-1]
        return pre + s, last
    # double final consonant -> single (zetten -> zet, bellen -> bel)
    if len(s) >= 2 and s[-1] == s[-2] and s[-1] not in VOWELS:
        s = s[:-1]
        underlying = s
    else:
        # open-syllable lengthening: maken -> maak, leven -> leef, leren -> leer
        if len(s) >= 2 and s[-1] not in VOWELS and s[-1] not in "wx" and s[-2] in "aeou" and (len(s) < 3 or s[-3] not in VOWELS):
            schwa = s[-2] == "e" and vowel_groups(s) > 1   # wandel-, luister-, teken-: unstressed e
            if not schwa:
                s = s[:-1] + s[-2] + s[-1]
        # loan verbs with stressed -eren (controleren -> controleer): stem ends 'er' after >1 syllables
        if root.endswith("eren") and vowel_groups(root[:-4]) >= 2 and not s.endswith("eer"):
            s = root[:-4] + "eer"
            underlying = s
        if root.endswith(("ëren",)):
            s = root[:-4] + ("ëer" if root[:-4].endswith("e") else "eer")   # creëer, kopieer
            underlying = s
    last = underlying[-2:] if underlying.endswith("ch") else "s" if underlying.endswith("sh") else underlying[-1:]
    if s.endswith("v"):
        s = s[:-1] + "f"
    elif s.endswith("z"):
        s = s[:-1] + "s"
    return pre + s, last


def conj_regular(inf, insep):
    stem, last = regular_stem(inf, insep)
    no_ge = insep
    suf = "t" if (last in KOFSCHIP) else "d"
    past = stem + ("te" if suf == "t" else "de")
    part_core = stem if stem.endswith(("t", "d")) else stem + suf
    part = part_core if no_ge else "ge" + part_core
    if not no_ge and part_core[:1] in ("e", "i", "u"):   # ge+e -> geë (geërgerd, geïnformeerd, geüpdatet)
        part = "ge" + {"e": "ë", "i": "ï", "u": "ü"}[part_core[0]] + part_core[1:]
    third = stem if stem.endswith("t") else stem + "t"
    return {"ik": stem, "jij": third, "hij": third, "pastIk": past, "pastRest": past + "n", "participle": part}


def conj_irregular(entry, inf):
    ik = entry["ik"]
    if ik.endswith("t"):
        third = ik
    elif len(ik) >= 2 and ik[-1] in "ao" and ik[-2] not in VOWELS:   # ga -> gaat, sla -> slaat
        third = ik + ik[-1] + "t"
    else:
        third = ik + "t"
    jij, hij = SPECIAL_PRESENT.get(inf, (ik, third, third))[1:]
    return {"ik": SPECIAL_PRESENT.get(inf, (ik,))[0], "jij": jij, "hij": hij,
            "pastIk": entry["pastSg"], "pastRest": entry["pastPl"], "participle": entry["participle"]}


def conjugate(inf, tags, irr):
    flags = [f for f in (tags.get("flags") or "").split(",") if f]
    sep = next((f[4:] for f in flags if f.startswith("sep:")), "")
    insep = "insep" in flags or inf in SEP_INSEP
    base = inf[len(sep):] if sep and inf.startswith(sep) else inf
    # irregular lookup: whole verb, then base, then root after an inseparable prefix
    entry, ipre = irr.get(base), ""
    if base in REGULAR_FORCE:
        entry = None
    elif not entry:
        p, r = split_insep(base, insep)
        if not p and insep:   # door-/onder-/over-/… inseparable: strip a known particle
            for q in ("achter", "onder", "door", "over", "voor", "weer", "mis", "vol", "om"):
                if base.startswith(q) and base[len(q):] in irr:
                    p, r = q, base[len(q):]
                    break
        if p and r in irr:
            entry, ipre = irr[r], p
    if entry:
        f = conj_irregular(entry, base if not ipre else base[len(ipre):])
        if ipre:
            f = {k: (ipre + v if k != "participle" else ipre + re.sub(r"^ge", "", v)) for k, v in f.items()}
        aux = entry.get("aux", "hebben")
    else:
        f = conj_regular(base, insep)
        aux = "hebben"
    if inf in SPECIAL_PRESENT and not sep:
        f["ik"], f["jij"], f["hij"] = SPECIAL_PRESENT[inf]
    # auxiliary from tags (per verb) wins
    if "zijn" in flags:
        aux = "zijn"
    elif "zijnhebben" in flags:
        aux = "zijn/hebben"      # zijn first: ik ben gefietst / getrouwd / gestopt (matches the hand-made verbs)
    elif entry and not any(x in flags for x in ("zijn", "zijnhebben")) and tags:
        aux = "hebben" if aux not in ("hebben", "zijn", "hebben/zijn") else aux
    if inf in AUX_FORCE:
        aux = AUX_FORCE[inf]
    if sep:
        for k in ("ik", "jij", "hij", "pastIk", "pastRest"):
            f[k] = f[k] + " " + sep
        p = f["participle"]
        f["participle"] = sep + p
    first_aux = aux.split("/")[0]
    modal = inf in MODALS or "modal" in flags
    refl = "refl" in flags
    both = aux == "zijn/hebben"
    intransitive_zijn = first_aux == "zijn" and not both
    pp = "—" if (modal or refl or intransitive_zijn) else "wordt " + f["participle"]
    pp2 = "—" if pp == "—" else "werd " + f["participle"]
    if inf in SPECIAL_IMPERATIVE:
        imp = SPECIAL_IMPERATIVE[inf]
    elif modal:
        imp = "—"
    else:
        stem = f["ik"].split(" ")[0]
        imp = stem + (" je" if refl else "") + ((" " + sep) if sep else "") + "!"
    forms = {
        "perfect": ("ben/heb " if both else "ben " if first_aux == "zijn" else "heb ") + f["participle"],
        "pluperfect": ("was/had " if both else "was " if first_aux == "zijn" else "had ") + f["participle"],
        "future": "zal " + inf if inf != "zullen" else "—",
        "conditional": "zou " + inf if inf != "zullen" else "zou",
        "imperative": imp,
    }
    if inf == "zullen":
        forms.update(perfect="—", pluperfect="—")
    if inf in IMPERSONAL and IMPERSONAL[inf]:
        a = IMPERSONAL[inf]
        f["ik"] = f["jij"] = "—"
        pp = pp2 = "—"
        forms["imperative"] = "—"
        forms["perfect"] = ("is " if a == "zijn" else "heeft ") + f["participle"]
        forms["pluperfect"] = ("was " if a == "zijn" else "had ") + f["participle"]
        aux = a
    if inf in NO_IMPERATIVE:
        forms["imperative"] = "—"
    if inf in NO_PASSIVE:
        pp = pp2 = "—"
    out = dict(f, aux=aux, pp=pp, pp2=pp2, forms=forms)
    for k, v in OVERRIDES.get(inf, {}).items():
        if k.startswith("forms."):
            out["forms"][k[6:]] = v
        else:
            out[k] = v
    return out


def load():
    src = json.load(io.open(os.path.join(HERE, "verbs_source.json"), encoding="utf-8"))
    tags = {}
    for p in sorted(glob.glob(os.path.join(HERE, "tags_*.tsv"))):
        for r in tsv(p):
            tags[r["inf"]] = r
    irr = {r["inf"]: r for r in tsv(os.path.join(HERE, "irregular.tsv"))}
    irr.update(IRREGULAR_EXTRA)
    ranks = {r["inf"]: (int(r["rank"]), r.get("est", "0") == "1") for r in tsv(os.path.join(HERE, "ranks.tsv"))}
    return src, tags, irr, ranks


def build(src, tags, irr, ranks):
    rows = []
    for v in src["verbs"]:
        inf = v["inf"]
        t = tags.get(inf, {})
        f = conjugate(inf, t, irr)
        rank, rank_est = ranks.get(inf, (None, False))
        rows.append(dict(
            nl=inf, en=t.get("en", ""), emoji=t.get("emoji") or "🔹",
            lvl=t.get("level") or v.get("level") or None,
            lvlEst=0 if (v.get("level") or t.get("lvlEst") == "0") else 1,
            rank=rank, rankEst=1 if rank_est else 0,
            flags=[x for x in (t.get("flags") or "").split(",") if x], body=t.get("body") or "none",
            **f))
    return rows


def existing_verbs():
    html = io.open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    pat = re.compile(r'nl: "([a-z]+)", emoji: "[^"]*",\s*ik: "([^"]*)", jij: "([^"]*)", hij: "([^"]*)", '
                     r'pastIk: "([^"]*)", pastRest: "([^"]*)",\s*participle: "([^"]*)", aux: "([^"]*)"')
    out = {}
    for m in pat.finditer(html):
        out.setdefault(m.group(1), dict(zip(["ik", "jij", "hij", "pastIk", "pastRest", "participle", "aux"], m.groups()[1:])))
    return out


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    src, tags, irr, ranks = load()
    args = sys.argv[1:]
    if "--show" in args:
        for inf in args[args.index("--show") + 1:]:
            print(inf, json.dumps(conjugate(inf, tags.get(inf, {}), irr), ensure_ascii=False))
        return
    rows = build(src, tags, irr, ranks)
    ex = existing_verbs()
    by = {r["nl"]: r for r in rows}
    bad = 0
    for inf, e in ex.items():
        r = by.get(inf)
        if not r:
            continue
        diffs = [(k, e[k], r[k]) for k in e if k != "aux" and e[k] != r[k]]
        if e["aux"].split("/")[0] != r["aux"].split("/")[0]:
            diffs.append(("aux", e["aux"], r["aux"]))
        if diffs:
            bad += 1
            print("MISMATCH", inf, diffs)
    print("checked %d hand-made verbs, %d mismatching; tags for %d/%d verbs; %d irregular entries"
          % (len([i for i in ex if i in by]), bad, len(tags), len(rows), len(irr)))
    if "--check" in args:
        return
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with io.open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// Generated by tools/verbs/conjugate.py from verbs_source.json + tags/irregular/ranks. Do not edit.\n")
        fh.write("window.VERB_INDEX = [\n")
        fh.write(",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in rows))
        fh.write("\n];\n")
    print("wrote", OUT, len(rows), "verbs")


if __name__ == "__main__":
    main()
