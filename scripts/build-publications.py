#!/usr/bin/env python3
"""
Regenerate the publication list in publications.html from data/publications.json.

Usage (from the repo root):
    python3 scripts/build-publications.py

Edit data/publications.json (the single source of truth), run this script, commit.
The script rewrites the blocks between the PUBS:START/PUBS:END and COUNTS:START/COUNTS:END
markers in publications.html. Graphical abstracts come from data/tocs.json.
"""
import html, json, re, sys

JSON_PATH = 'data/publications.json'
TOCS_PATH = 'data/tocs.json'
PAGE = 'publications.html'
ME = 'Gimferrer'
REVIEWS = {30, 33}      # reviews / mini-reviews
SOFTWARE = {13, 23}     # software / code papers


def esc(s):
    return html.escape(s, quote=False)


def title_html(t):
    t = esc(t)
    t = t.replace('g-C3N4', 'g-C<sub>3</sub>N<sub>4</sub>')
    t = re.sub(r'\bH2\b', 'H<sub>2</sub>', t)
    return t


def toc_src(doi, tocs):
    v = tocs.get(doi.lower())
    if not v:
        return None
    return v if v.startswith('http') else 'assets/tocs/' + v


def cite(p, tocs):
    au = []
    for a in p['authors']:
        if a.startswith(ME):
            au.append('<b>' + esc(a) + ('*' if p['corresponding_author'] else '') + '</b>')
        else:
            au.append(esc(a))
    t = title_html(p['title'])
    s = '; '.join(au) + ' ' + t + ('' if t.endswith('?') else '.')
    s += ' <i>' + esc(p['journal_abbr']) + '</i> <b>' + str(p['year']) + '</b>'
    if p['volume']:
        s += ', <i>' + p['volume'] + '</i>'
        if p['issue']:
            s += ' (' + p['issue'] + ')'
        pg = p['article_number'] or (p['first_page'] + ('-' + p['last_page'] if p['last_page'] else ''))
        if pg:
            s += ', ' + pg
    elif 'Dalton' in p['journal_abbr']:
        s += ', Advance Article'
    s += '. <a class="doi" href="https://doi.org/%s" rel="noopener">DOI</a>' % p['doi']
    return s


def main():
    pubs = json.load(open(JSON_PATH, encoding='utf-8'))['publications']
    tocs = json.load(open(TOCS_PATH, encoding='utf-8'))
    pubs.sort(key=lambda x: -x['num'])
    first = sum(1 for p in pubs if p['authors'][0].startswith(ME))
    corr = sum(1 for p in pubs if p['corresponding_author'])

    out, cur, buf = [], None, []

    def flush():
        if cur is not None:
            n = len(buf)
            out.append('<div class="yr"><span>%d</span><small>%d publication%s</small></div>\n<ul class="pubs">\n%s\n</ul>'
                       % (cur, n, '' if n == 1 else 's', '\n'.join(buf)))

    for p in pubs:
        if p['year'] != cur:
            flush()
            cur, buf = p['year'], []
        roles = ['all']
        if p['authors'][0].startswith(ME):
            roles.append('first')
        if p['corresponding_author']:
            roles.append('corr')
        if p['num'] in REVIEWS:
            roles.append('rev')
        if p['num'] in SOFTWARE:
            roles.append('soft')
        toc = toc_src(p['doi'], tocs)
        attr = ' data-toc="%s"' % toc if toc else ''
        buf.append('<li id="p%d" data-r="%s"%s><span class="no">%d</span><span class="ref">%s</span></li>'
                   % (p['num'], ' '.join(roles), attr, p['num'], cite(p, tocs)))
    flush()

    # Preprints (listed first, not counted in the totals)
    pre = json.load(open(JSON_PATH, encoding='utf-8')).get('preprints', [])
    if pre:
        items = []
        for i, q in enumerate(pre, 1):
            items.append('<li id="%s" data-r="all"><span class="no">P%d</span><span class="ref">%s et al. %s. <i>%s</i> <b>%d</b>, preprint. <a class="doi" href="https://doi.org/%s" rel="noopener">DOI</a></span></li>'
                         % (q['id'], i, esc(q['first_author']), esc(q['title']), esc(q['repository']), q['year'], q['doi']))
        out.insert(0, '<div class="yr"><span>Preprints</span><small>%d preprint%s, not counted below</small></div>\n<ul class="pubs">\n%s\n</ul>'
                   % (len(pre), '' if len(pre) == 1 else 's', '\n'.join(items)))

    page = open(PAGE, encoding='utf-8').read()
    counts = '%d publications · %d as first author · %d as corresponding author (*).' % (len(pubs), first, corr)
    page = re.sub(r'(<!-- COUNTS:START -->).*?(<!-- COUNTS:END -->)', r'\g<1>' + counts + r'\g<2>', page, flags=re.S)
    page = re.sub(r'(<!-- PUBS:START -->).*?(<!-- PUBS:END -->)',
                  lambda m: m.group(1) + '\n' + '\n'.join(out) + '\n' + m.group(2), page, flags=re.S)
    open(PAGE, 'w', encoding='utf-8').write(page)
    print('Wrote %s: %s' % (PAGE, counts))


if __name__ == '__main__':
    sys.exit(main())
