# State

Last updated: 2026-12-17. Status 1 is tomorrow; see docs/roadmap.md and the criteria below.

## Done
- Git on main, pushed to https://github.com/BluDno/Resurse-Biserica. .gitignore.
- Agent files: AGENTS.md, CLAUDE.md, docs/*, docs/specs/TEMPLATE.md, bin/check (green).
- Project story (docs/project.md) and 5 decisions (docs/decisions.md).
- Final mockup: one file `docs/mockups/BBSO Res.excalidraw` with 10 linked desktop screens (Login, Main page, Cantece, Tracks, Partituri, Cursuri, Curs Pian, Curs Bas, Curs Chitara, Cont) + logo.
- Draft specs rewritten to match it (docs/specs/: layout, login, main-page, songs, tracks, sheets, courses, account). Questions answered; approved by the human (2026-12-16).
- Skill write-spec (.agents/skills/write-spec).
- Docker up (node 24.22.1, yarn 4.18.1). node_modules lives in a Docker volume (fixes EPERM symlink error).
- All 10 pages rebuilt from the approved specs (2026-12-16); 5 components. `yarn build` passes; not yet checked in the browser by the human.

- Pages workflow (.github/workflows/deploy-pages.yml), README.md with the address, skill deploy-pages; pushed to main (2026-12-16). Human set Settings > Pages > Source: GitHub Actions. Site opening not yet confirmed.
- Human: checked all pages in the browser (375/1280 px), added photos and the first sheet PDF (cristus-victor.pdf), added PNG exports of the mockup.
- Specs approved by the human.

## Next, in this order
1. Human: confirm the Actions run is green and https://bludno.github.io/Resurse-Biserica/ opens.
2. ~~Human: write ai-log entries~~ Done (5 entries written by the human, 2026-12-17; the agent never edits docs/ai-log.md).
3. Human: Toggl project, timers, exported report (shown to the teacher, not kept in the repo).
4. Presentation prep (10 min, any line can be asked); agent explains the code on 2026-12-17.

## Status 1 criteria (10 points)
Mockups of all screens 1-1.5 · agent repo (AGENTS.md, state, 3+ decisions, specs, one skill, bin/check) 1-1.5 · Docker + GitHub Pages 1 · 3+ Vue screens with routes at 375/1280 px 2 · reactivity: v-model form, v-for from ref, v-if, events 1.5 · 5+ components with props and emits 2 · Toggl, ai-log (5+ entries), commits 1.5.

## Cuts if time runs short
Playwright tests, extra skills, anything beyond the 10 pages (never mockups/components/Pages).

## Open questions
- Waiting for the human: more sheet PDFs in src/assets/partituri/ (named <song-slug>.pdf) as they become available.

## Rejected proposals
(none yet)
