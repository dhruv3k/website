"""Build tools/verbs/verbs_source.json from the dutchfluency.com verb index pages.

Only facts are kept: infinitives, the site's top-100 rank and the CEFR levels it shows.
Usage:  python fetch_list.py ALL_HTML MAIN_HTML > verbs_source.json
(download the pages once with curl; see the root CLAUDE.md)
"""
import json
import re
import sys
from html import unescape

LINK = re.compile(r'href="/dutch-verb-conjugator/([^"/?#]+)"[^>]*>(.*?)</a>', re.S)
SKIP = {"all", "separable-verbs"}


def links(html):
    out = []
    for slug, text in LINK.findall(html):
        if slug in SKIP:
            continue
        word = unescape(re.sub(r"<[^>]+>", " ", text)).strip().split()
        out.append((slug, word[0] if word else slug))
    return out


def section(html, title_regex):
    """Return the html between a heading matching title_regex and the next h2/h3."""
    m = re.search(r"<h[23][^>]*>\s*" + title_regex + r".*?</h[23]>", html, re.S | re.I)
    if not m:
        return ""
    nxt = re.search(r"<h[23][^>]*>", html[m.end():])
    return html[m.end(): m.end() + (nxt.start() if nxt else len(html))]


def main():
    all_html = open(sys.argv[1], encoding="utf-8").read()
    main_html = open(sys.argv[2], encoding="utf-8").read()
    verbs = []
    seen = set()
    for slug, word in links(all_html):
        inf = unescape(slug).lower()
        if inf not in seen and re.fullmatch(r"[a-zà-ÿ]+", inf):
            seen.add(inf)
            verbs.append(inf)
    top = []
    for slug, _ in links(section(main_html, r"The 100 most used")):
        if slug not in top:
            top.append(slug)
    levels = {}
    for lvl in ["A1", "A2", "B1", "B2", "C1"]:
        for slug, _ in links(section(main_html, r"Level\s+" + lvl)):
            levels.setdefault(slug, lvl)
    rows = [{"inf": v, "rank": (top.index(v) + 1) if v in top else None, "level": levels.get(v)} for v in verbs]
    sys.stdout.reconfigure(encoding="utf-8")
    json.dump({"count": len(rows), "top100": top, "levels_shown": levels, "verbs": rows},
              sys.stdout, ensure_ascii=False, indent=0)
    print(f"verbs={len(rows)} top={len(top)} levels={len(levels)}", file=sys.stderr)


if __name__ == "__main__":
    main()
