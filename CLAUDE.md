# CLAUDE.md — mgimferrer.github.io

Project reference for AI-assisted development. **Update this file at the end of every task.**

## Owner rules (set by Martí, 2026-12-07)

- **Commits and pushes are made as Martí.** The repo git config already is `Martí Gimferrer <mgimferrer18@gmail.com>`; never change it. Do **not** add `Co-Authored-By` lines or any Claude/AI attribution to commits or pushes.
- **Claude may push** to `origin master` without asking. If the sandbox blocks it (SSH to github.com has been blocked before: `CONNECT github.com:22: Forbidden`), say so and give Martí the command: `git push origin master` from the repo folder.
- Never publish confidential material. In particular, the **RyC 2026 proposal (PROTOBOND) must not be mentioned on the site** until Martí says so. The site stays English-only.
- Tone: humble, factual, no hype. Numbers and roles must match the submitted RyC CVA (see "Facts to keep consistent").
- **Avoid em/en dashes** in all site text (use commas, colons, "to", or a plain hyphen; ranges like 2026-2030 and pages 23651-23660 use hyphens; paper titles stay as published). Group name on the About page: "CCBC group" (not "Prof. Ricardo Mata").
- Files in the mounted workspace cannot be deleted/renamed by Claude without asking; prefer editing in place.

## Project overview

Personal academic site of **Dr. Martí Gimferrer**, hosted at https://mgimferrer.github.io via GitHub Pages (repo `mgimferrer/mgimferrer.github.io`, branch `master`, push = deploy).
Stack: plain HTML5 / CSS3 / vanilla JS, **no build step at deploy time**. Pages are hand-editable static HTML; one helper script regenerates the publication list.
Design: multi-page layout modelled on https://cchembio.github.io (Mata group), "editorial" look: warm paper background, serif headings, navy ink, **orange accent**, blue secondary.

## File structure

```
index.html            Home: statement, welcome, 3 research cards, latest 5 news
about.html            "M. Gimferrer": photo, bio, education, positions, funding, service
research.html         3 research lines, each with figure + key publications (DOI links)
publications.html     Full list (generated block), role filters, optional graphical abstracts
software.html         APOST-3D, Q-Chem, Molpro, Olex2/NoSpherA2
collaborations.html   Leaflet map (real OSM map) + research stays + collaborations
teaching.html         Supervision, teaching, selected talks
news.html             Full news archive (Home shows the newest 5)
style.css             All styles (CSS variables in :root)
script.js             Mobile nav, footer year, Leaflet map data (collaborations page)
hero.js               Home hero animation (canvas): H atom passes X→Y, bond = orange lens + 2 electrons
publications.js       Filters + "Show graphical abstracts" toggle (publications page)
data/publications.json   SINGLE SOURCE OF TRUTH for the publication list
data/tocs.json           DOI -> graphical abstract (local filename or direct URL)
scripts/build-publications.py   Regenerates the list in publications.html
scripts/fetch-tocs.py           Downloads TOC images (needs requests, cloudscraper, Pillow)
assets/               portrait.jpg, research figures, favicon.svg, tocs/ (graphical abstracts)
sitemap.xml, robots.txt, _config.yml (Jekyll excludes CLAUDE.md and scripts/), .gitignore
```

Assets are linked with a cache-busting query (`script.js?v=YYYYMMDD` (currently 20261209), same for style.css, hero.js, publications.js): bump the date in all pages when changing them, so visitors do not keep a stale copy.

Header/nav/footer are duplicated in every page (no templating). When changing nav or footer, edit **all 8 pages**. Active page = `class="on" aria-current="page"` on its nav link.

## Design system

CSS variables (`:root` in style.css): `--bg #faf7f1` page, `--sand #f1ebdd` bands, `--paper #fff` cards, `--ink #16213a` text/navy, `--soft #586280` muted text, `--rule #e4ddcd` lines, `--orange #e8590c` accent (fills, rules, big italic), `--orange-ink #b84a06` accent for small text (AA contrast), `--orange-pale #fdeee3`, `--blue #3f63b5` links/secondary, `--blue-pale #e8eefa`.
Fonts: **system stacks only** (serif `ui-serif/Iowan/Charter/Georgia`, sans `ui-sans/Inter/system-ui`). No Google Fonts on purpose (GDPR, speed). External requests: only Leaflet (cdnjs) and OSM tiles on collaborations.html.
Breakpoints: 900px (burger menu, columns stack), 600px (single column).

## Publications workflow

1. Edit `data/publications.json` (add entry with next `num`, fields: num, doi, corresponding_author, year, journal_full, journal_abbr, volume, issue, first_page, last_page, article_number, title, authors[]). Citation style ACS; Martí is `"Gimferrer, M."`; `corresponding_author` true adds `*`.
2. Optionally add graphical abstract to `data/tocs.json` (lowercase DOI -> filename in `assets/tocs/` or direct URL; RSC blocks hotlinking, so RSC images must be local files).
3. Run `python3 scripts/build-publications.py` (from repo root). It rewrites the counts line and the list between `PUBS:START/END` and `COUNTS:START/COUNTS:END` markers in publications.html. Counts (total / first author / corresponding) are computed automatically.
4. Review roles in the script: `REVIEWS = {30, 33}`, `SOFTWARE = {13, 23}` (publication numbers).
5. Also: add a news item (news.html; and the Home list = newest 5), update key publications in research.html if relevant, then commit and push.

Current state: **35 publications, 15 first author, 7 corresponding (p22, p23, p25, p30, p31, p33, p35)**. p35 = Ahmad et al., ACS Catal. 2026 (DOI 10.1021/acscatal.6c06355); vol. 16, pp. 23651–23660 (taken from the ACS page, confirmed by Martí 2026-12-07). p32 (Dalton Trans.) still "Advance Article". p23 article number fixed to 172502 (was wrong, 2026-12-07).
Graphical abstracts are shown by default on publications.html (button hides them). 22 local files + p30 (Elsevier CDN URL) + p32 (local PNG). No TOC for p31/p34 (AIP blocks), p33 (Springer, skipped by choice), p29, p2/p4/p8 (MDPI), p17.

## Facts to keep consistent (from the submitted RyC 2026 CVA, 7 Dec 2026)

- Position: postdoc, Göttingen, since 01/08/2023 (group of R. A. Mata); co-PI of VolkswagenStiftung NEXT – Quantum Biology project **ELECTRA** (2026–2030, WP1 leader), which funds his position since 03/2026.
- h-index 18 (Google Scholar), 17 (Scopus, 713 citations). 35 papers: 15 first author, 7 corresponding.
- Research stays: Saarland (2021 and 2022, 3 months each, HPC-Europa3; the CVA says 2020 by typo, Martí confirmed 2021 on 2026-12-08), UC Berkeley (4 months, 2020, MOB2019), DIPC Donostia (3 months, 2017), QMUL London (3 months, 2015).
- Supervision: formal co-supervisor of L. Schiebel and M. Breitenbach (PhD), 3 MSc + 2 BSc theses; substitute lecturer BSc/MSc theoretical chemistry (~100 h).
- Talks: Sorbonne Université invited seminar 09/10/2026; CBOND2026 (08–11/09/2026), DFT2026 (23–27/08/2026), ESPA2026 (30/06–03/07/2026); ICDM10 and POMMESS 2025 invited; WATOC2025 selected 18 of 109.

## Pending / to confirm with Martí

- **CV PDF**: Martí will generate a public CV later; add nothing until then (button stays commented out in about.html).
- **Funding amount**: old site 362,680 €; CVA 372,680 € (total 1,980,210 €). Site states no amount until confirmed.
- **Saarland stays**: 2021 and 2022 (confirmed by Martí; CVA typo). No extra collaborators to add (confirmed).
- ISIS / Oviedo / Sorbonne / RWTH notes are inferred from the CVA — Martí will check. Salerno is listed with no person/topic (none needed).
- APOST-3D GitHub link added: https://github.com/mgimferrer/APOST3D
- **News wording**: DONE 2026-12-08, warm but simple tone (all 14 items rewritten by Martí's request). Keep this tone for new items (news.html full list; Home shows the newest 5 in index.html).
- **Collaborations list** (2026-12-08): Göttingen (Alcarazo, Meyer, Mata, M. Fischer), MPI-NAT (Chari, Jayatilaka), Girona (Salvador, Poater), UC Berkeley (Head-Gordon), Oviedo, Sorbonne, RWTH Aachen. Salerno and ISIS removed. Martí confirmed no extra collaborators are needed.
- **Home hero**: DONE 2026-12-07 — animated canvas (hero.js, option D1 dark; light variant via `data-theme="light"` on `#hero-anim`). Respects prefers-reduced-motion (starts paused, Play button); noscript fallback = old static figure assets/research-fig-cba.png (still used on Research page and Home card).
- **Q-Chem 7 preprint** (ChemRxiv, doi 10.26434/chemrxiv.15013840/v1, posted 2026-12-13, 256 authors, Martí co-author): linked on the Software page (Q-Chem card) and in the news (Dec 2026). Also listed in a "Preprints" block at the top of publications.html as "Feng, X. et al." (data/publications.json key `preprints`, rendered by the build script; not counted in 35/15/7). Update the links when the journal version appears.
- Optional ideas: show TOC thumbnails on Research page; self-host fonts; "Open positions" block when a group exists.
- Old files kept: `assets/MGimf-2025-Photo.png` (unused), `scripts/fetch-tocs.py`.
