"""Create sentence-writing job files for verbs that have no example sentences yet.

    python make_sentence_jobs.py --list                      # how many verbs still need sentences, per level
    python make_sentence_jobs.py --level A2 --size 14 --start 11
    python make_sentence_jobs.py --all --size 14 --start 11

Writes sentjobs/job_NN.tsv (columns: inf, en, aux, col, form), one row per verb x column whose form is
not "—", using the forms in grammar/verbs/ext/allverbs.js (run conjugate.py first). A verb counts as
"done" when it is one of the 68 hand-made verbs (existing_verbs.txt) or already has lines in any
grammar/verbs/ext/*sentences*.js file. Agents write grammar/verbs/ext/<prefix>_NN.js (see README.md).
"""
import argparse
import collections
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
EXT = os.path.join(os.path.dirname(os.path.dirname(HERE)), "grammar", "verbs", "ext")
COLS = [("infinitive", "nl"), ("ik_pres", "ik"), ("jij_pres", "jij"), ("hij_pres", "hij"),
        ("ik_past", "pastIk"), ("rest_past", "pastRest"), ("participle", "participle")]
LEVELS = ["A1", "A2", "B1", "B2", "C1"]


def load_index():
    t = io.open(os.path.join(EXT, "allverbs.js"), encoding="utf-8").read()
    return json.loads(t[t.index("["):t.rindex("]") + 1])


def done_verbs():
    done = set(io.open(os.path.join(HERE, "existing_verbs.txt"), encoding="utf-8").read().split())
    for f in glob.glob(os.path.join(EXT, "*sentences*.js")):
        body = io.open(f, encoding="utf-8").read()
        for lit in re.findall(r'"(?:\\.|[^"\\])*"', body[body.find("concat("):]):
            done.add(json.loads(lit).split("\t")[0])
    return done


def rows_for(r):
    items = [(c, r[k]) for c, k in COLS]
    items += [(k, r["forms"][k]) for k in ("perfect", "pluperfect", "future", "conditional", "imperative")]
    items += [("passive_pres", r["pp"]), ("passive_past", r["pp2"])]
    return [(c, f) for c, f in items if f and f != "—"]


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--level", choices=LEVELS)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--size", type=int, default=14, help="verbs per job (14 ≈ 190 sentences)")
    ap.add_argument("--start", type=int, default=11, help="first job number (01–10 were used for the top 200)")
    a = ap.parse_args()
    idx, done = load_index(), done_verbs()
    todo = [r for r in idx if r["nl"] not in done]
    # most useful first: rank, then level, then alphabet
    todo.sort(key=lambda r: (r["rank"] or 10**6, LEVELS.index(r["lvl"]) if r["lvl"] in LEVELS else 9, r["nl"]))
    if a.list or not (a.level or a.all):
        c = collections.Counter(r["lvl"] for r in todo)
        print("verbs without sentences: %d  (%s)" % (len(todo), ", ".join("%s %d" % (l, c[l]) for l in LEVELS)))
        print("≈ %d sentences" % sum(len(rows_for(r)) for r in todo))
        return
    if a.level:
        todo = [r for r in todo if r["lvl"] == a.level]
    os.makedirs(os.path.join(HERE, "sentjobs"), exist_ok=True)
    n = a.start
    for i in range(0, len(todo), a.size):
        part = todo[i:i + a.size]
        path = os.path.join(HERE, "sentjobs", "job_%02d.tsv" % n)
        with io.open(path, "w", encoding="utf-8", newline="\n") as fh:
            fh.write("inf\ten\taux\tcol\tform\n")
            for r in part:
                for c, f in rows_for(r):
                    fh.write("%s\t%s\t%s\t%s\t%s\n" % (r["nl"], r["en"], r["aux"], c, f))
        print("job_%02d.tsv  %d verbs  %s … %s" % (n, len(part), part[0]["nl"], part[-1]["nl"]))
        n += 1


if __name__ == "__main__":
    main()
