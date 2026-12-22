"""Validate grammar/mini/ext/add_*.js (MINI_ADD). Usage: python tools/check_mini_add.py [files...]
Checks JSON payload, fields, duplicates (vs tools/mini_items.json and other add files), that each
sentence contains the item word (fill-in exercise), sentence lengths and visuals."""
import glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
EXT = os.path.join(ROOT, 'grammar', 'mini', 'ext')
PRE = 'window.MINI_ADD = (window.MINI_ADD || []).concat('
POS = {'noun', 'adj', 'det', 'pron', 'verb', 'prep', 'conj', 'adv', 'num', 'phrase', 'excl'}
ALLOWED_NAMES = {'Lars', 'Lotte', 'Thomas', 'Krish', 'Strea', 'Hanu'}


def load(path):
    s = open(path, encoding='utf-8').read().strip()
    if not s.startswith(PRE) or not s.endswith(');'):
        raise ValueError('file must start with "%s" and end with ");"' % PRE)
    return json.loads(s[len(PRE):-2])


def word_of(nl):
    w = re.sub(r'^(de|het)\s+', '', nl, flags=re.I)
    return w


def contains(sent, word):
    word = word.rstrip('!?.').strip()
    if not word:
        return True
    pat = r'(^|[^\w])' + re.escape(word) + r'(?=$|[^\w])'
    return re.search(pat, sent, re.I | re.U) is not None


def main(files):
    items_json = json.load(open(os.path.join(HERE, 'mini_items.json'), encoding='utf-8'))
    existing = {t: {x['nl'].lower() for x in v} for t, v in items_json.items()}
    all_files = sorted(glob.glob(os.path.join(EXT, 'add_*.js')))
    files = files or all_files
    errs = warns = 0
    seen = {}  # tab -> {nl: file}
    # register every add file first, so duplicates across files are caught
    data = {}
    for f in all_files + [x for x in files if x not in all_files]:
        try:
            data[f] = load(f)
        except Exception as e:
            print('ERROR %s: %s' % (os.path.basename(f), e)); errs += 1; data[f] = []
    total = 0
    for f, blocks in data.items():
        name = os.path.basename(f)
        check = f in files or os.path.abspath(f) in [os.path.abspath(x) for x in files]
        for b in blocks:
            tab = b.get('tab')
            if tab not in existing:
                print('ERROR %s: unknown tab %r' % (name, tab)); errs += 1; continue
            for it in b.get('items', []):
                nl = it.get('nl', '')
                key = nl.lower()
                where = '%s [%s/%s] %s' % (name, tab, b.get('section'), nl)
                if key in existing[tab]:
                    if check: print('DUP  %s: already in the tab' % where); errs += 1
                    continue
                if key in seen.setdefault(tab, {}):
                    if check: print('DUP  %s: also in %s' % (where, seen[tab][key])); errs += 1
                    continue
                seen[tab][key] = name
                if not check:
                    continue
                total += 1
                for fld in ('emoji', 'nl', 'en'):
                    if not it.get(fld):
                        print('ERROR %s: missing %s' % (where, fld)); errs += 1
                fm = it.get('forms')
                if fm is not None and fm.get('pos') not in POS:
                    print('ERROR %s: forms.pos %r' % (where, fm.get('pos'))); errs += 1
                ss = it.get('sentences') or []
                if len(ss) != 2:
                    print('ERROR %s: %d sentences (need 2)' % (where, len(ss))); errs += 1
                w = word_of(nl)
                alts = [a.strip() for a in re.split(r'\s*/\s*', w) if a.strip()]
                for i, s in enumerate(ss):
                    for fld in ('nl', 'en'):
                        if not s.get(fld):
                            print('ERROR %s: sentence %d missing %s' % (where, i + 1, fld)); errs += 1
                    if not isinstance(s.get('tags', []), list) or not isinstance(s.get('visuals', []), list):
                        print('ERROR %s: tags/visuals must be lists' % where); errs += 1
                    if len(s.get('visuals', [])) > 5 or '❌' in s.get('visuals', []):
                        print('WARN %s: visuals >5 or contains ❌' % where); warns += 1
                    t = s.get('nl', '')
                    if alts and not any(contains(t, a) for a in alts):
                        print('WARN %s: sentence %d lacks the word: %s' % (where, i + 1, t)); warns += 1
                    nw = len(t.split())
                    if nw > 18:
                        print('WARN %s: sentence %d has %d words' % (where, i + 1, nw)); warns += 1
    print('checked %d new item(s): %d error(s), %d warning(s)' % (total, errs, warns))
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main([os.path.abspath(a) for a in sys.argv[1:]]))
