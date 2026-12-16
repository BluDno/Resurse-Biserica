# State

Last updated: 2026-12-16 (day 1). Status 1 is in 1 day; see docs/roadmap.md and the criteria below.

## Done
- Git on main, pushed to https://github.com/BluDno/Resurse-Biserica. .gitignore.
- Agent files: AGENTS.md, CLAUDE.md, docs/*, docs/specs/TEMPLATE.md, bin/check (green).
- Project story (docs/project.md) and 5 decisions (docs/decisions.md).
- Final mockup: one file `docs/mockups/BBSO Res.excalidraw` with 10 linked desktop screens (Login, Main page, Cantece, Tracks, Partituri, Cursuri, Curs Pian, Curs Bas, Curs Chitara, Cont) + logo.
- Draft specs rewritten to match it (docs/specs/: layout, login, main-page, songs, tracks, sheets, courses, account). Questions answered; approved by the human (2026-12-16).
- Skill write-spec (.agents/skills/write-spec).
- Docker up (node 24.22.1, yarn 4.18.1). node_modules lives in a Docker volume (fixes EPERM symlink error).
- All 10 pages rebuilt from the approved specs (2026-12-16); 5 components. `yarn build` passes; not yet checked in the browser by the human.

## Next, in this order
3. Human: check every page in the browser against the mockup; add photos and PDFs; add PNG exports of the mockup; write ai-log entries.
8. Publish to GitHub Pages (/deploy-pages); address in README.md.
9. Toggl report export, ai-log >= 5 entries, presentation prep (10 min, any line can be asked).

## Status 1 criteria (10 points)
Mockups of all screens 1-1.5 · agent repo (AGENTS.md, state, 3+ decisions, specs, one skill, bin/check) 1-1.5 · Docker + GitHub Pages 1 · 3+ Vue screens with routes at 375/1280 px 2 · reactivity: v-model form, v-for from ref, v-if, events 1.5 · 5+ components with props and emits 2 · Toggl, ai-log (5+ entries), commits 1.5.

## Cuts if time runs short
Playwright tests, extra skills, anything beyond the 10 pages (never mockups/components/Pages).

## Open questions
- GitHub remote and Pages address: not created yet.
- Waiting for the human: photos for image cards (src/assets/images/) and sheet PDFs (src/assets/partituri/).

## Rejected proposals
(none yet)
