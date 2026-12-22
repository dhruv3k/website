"""Check every verb sentence file against the current forms in allverbs.js.

    python check_sentences.py            # report problems
    python check_sentences.py --clean    # also drop lines whose form is now "—" (rewrites the files)

A line is OK when every word of its column's form occurs in the Dutch sentence (separable parts may
be split; "ben/heb X" accepts either auxiliary; a trailing "!" is ignored). Run after conjugate.py
changes and after new sentence files arrive, then run tools/inline_ext.py.
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
EXT = os.path.join(os.path.dirname(os.path.dirname(HERE)), "grammar", "verbs", "ext")
KEY = {"infinitive": "nl", "ik_pres": "ik", "jij_pres": "jij", "hij_pres": "hij", "ik_past": "pastIk",
       "rest_past": "pastRest", "participle": "participle", "passive_pres": "pp", "passive_past": "pp2"}


def form_of(r, col):
    return r["forms"][col] if col in r["forms"] else r[KEY[col]]


def ok(form, nl):
    words = set(re.findall(r"[\wëïéèüöä'-]+", nl.lower()))
    return all(any(alt.strip("!").lower() in words for alt in part.split("/")) for part in form.split())


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    clean = "--clean" in sys.argv
    t = io.open(os.path.join(EXT, "allverbs.js"), encoding="utf-8").read()
    by = {r["nl"]: r for r in json.loads(t[t.index("["):t.rindex("]") + 1])}
    total = bad = dead = 0
    for f in sorted(glob.glob(os.path.join(EXT, "*sentences*.js"))):
        src = io.open(f, encoding="utf-8").read()
        head, body = src[:src.index("concat(")], src[src.index("concat("):]
        keep = []
        for lit in re.findall(r'"(?:\\.|[^"\\])*"', body):
            line = json.loads(lit)
            total += 1
            parts = line.split("\t")
            if len(parts) != 4 or parts[0] not in by or parts[1] not in KEY and parts[1] not in by[parts[0]]["forms"]:
                bad += 1
                print("MALFORMED", os.path.basename(f), line[:80])
                continue
            inf, col, nl, en = parts
            form = form_of(by[inf], col)
            if form == "—":
                dead += 1
                continue
            if not ok(form, nl):
                bad += 1
                print("MISMATCH", os.path.basename(f), inf, col, "form=%r" % form, "|", nl)
            keep.append(line)
        if clean:
            io.open(f, "w", encoding="utf-8", newline="\n").write(
                head + "concat([\n" + ",\n".join("  " + json.dumps(x, ensure_ascii=False) for x in keep) + "\n]);\n")
    print("lines %d | mismatching or malformed %d | form now '—' %d%s"
          % (total, bad, dead, " (removed)" if clean and dead else ""))


if __name__ == "__main__":
    main()
