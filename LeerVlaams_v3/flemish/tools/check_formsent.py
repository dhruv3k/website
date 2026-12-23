"""Check grammar/mini/ext/formsent_*.js (MINI_FORMSENT): strict JSON array, required fields, and every
sentence contains its form as a whole word / phrase.  Optional: a batch file (list of {tab,item,col,must})
to also check that every batch entry is covered (or skipped with a reason).
Usage: python tools/check_formsent.py [formsent_N.js] [batch.json]"""
import json, re, sys, glob, os
HERE = os.path.dirname(os.path.abspath(__file__))
EXT = os.path.join(HERE, '..', 'grammar', 'mini', 'ext')

def load(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'concat\(\s*(\[.*\])\s*\)\s*;?\s*$', s, re.S)
    if not m: raise ValueError('expected window.MINI_FORMSENT = (window.MINI_FORMSENT || []).concat([...]);')
    return json.loads(m.group(1))

def has(nl, must):
    return re.search(r'(?<![\w])' + re.escape(must) + r'(?![\w])', nl, re.I | re.U) is not None

def must_of(e):
    return e.get('must')

files = [a for a in sys.argv[1:] if a.endswith('.js')] or sorted(glob.glob(os.path.join(EXT, 'formsent_*.js')))
batch = [a for a in sys.argv[1:] if a.endswith('.json')]
errors = 0; total = 0; seen = set()
for f in files:
    try: rows = load(f)
    except Exception as ex: print(f, 'PARSE ERROR', ex); errors += 1; continue
    for i, e in enumerate(rows):
        total += 1
        for k in ('tab', 'item', 'col', 'must'):
            if not e.get(k) and not (k == 'must' and e.get('skip')): print(f, i, 'missing', k); errors += 1
        key = (e.get('tab'), e.get('item'), e.get('col')); seen.add(key)
        if e.get('skip'):
            if not e.get('reason'): print(f, i, 'skip without reason'); errors += 1
            continue
        if not e.get('nl') or not e.get('en'): print(f, i, 'missing nl/en'); errors += 1; continue
        m = must_of(e)
        alts = [m] + ([m + 'e', 'het ' + m] if e.get('col') == 'sup' else [])
        if m and not any(has(e['nl'], a) for a in alts): print(f, i, 'form not in sentence:', m, '|', e['nl']); errors += 1
        n = len(e['nl'].split())
        if n < 4 or n > 16: print(f, i, 'length', n, '|', e['nl'])
for b in batch:
    for e in json.load(open(b, encoding='utf-8')):
        if (e['tab'], e['item'], e['col']) not in seen: print('not covered:', e['tab'], e['item'], e['col']); errors += 1
print(total, 'sentences,', errors, 'errors')
sys.exit(1 if errors else 0)
