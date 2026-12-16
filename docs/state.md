# State

Last updated: 2026-12-16 (day 1). Status 1 is in 1 day; see docs/roadmap.md and the criteria below.

## Done
- Git initialized on main (no commit yet, no remote). .gitignore.
- Agent files: AGENTS.md, CLAUDE.md, docs/*, docs/specs/TEMPLATE.md, bin/check (green).
- Project story (docs/project.md) and 5 decisions (docs/decisions.md).
- 10 mockup drafts (.excalidraw) in docs/mockups/, not yet reviewed by the human. First commit made locally; push blocked (403, wrong GitHub account).
- Docker up (node 24.22.1, yarn 4.18.1). node_modules lives in a Docker volume (fixes EPERM symlink error).
- Scaffold: Vite 8 + Vue 3 (optionsAPI off) + Tailwind 4 + Vue Router (hash history); placeholder HomeView; `yarn build` passes. Not committed yet.

## Next, in this order
1. Human: start Toggl, create the GitHub repo and give the URL. First commit (scaffold) is waiting.
3. Login screen built (docs/specs/login.md); human verifies at 375/1280 px. Next spec: catalog.
3. Mockups: first drafts generated in docs/mockups/ (10 screens). Human corrects them in excalidraw.com, adds PNG exports.
5. Skill write-spec in .agents/skills/ (+ the row in AGENTS.md already points there).
6. Build in this order: login, catalog, song page, admin list. Per screen: spec -> plan -> code -> verify at 375/1280 px -> ai-log entry.
7. 5+ components (SongCard, ResourceCard, YouTubePlayer, TrackRow, TabBar...), with props and emits.
8. Publish to GitHub Pages (/deploy-pages); address in README.md.
9. Toggl report export, ai-log >= 5 entries, presentation prep (10 min, any line can be asked).

## Status 1 criteria (10 points)
Mockups of all screens 1-1.5 · agent repo (AGENTS.md, state, 3+ decisions, specs, one skill, bin/check) 1-1.5 · Docker + GitHub Pages 1 · 3+ Vue screens with routes at 375/1280 px 2 · reactivity: v-model form, v-for from ref, v-if, events 1.5 · 5+ components with props and emits 2 · Toggl, ai-log (5+ entries), commits 1.5.

## Cuts if time runs short
Playwright tests, extra skills, real YouTube player, admin screens (cut admin first, never mockups/components/Pages).

## Open questions
- GitHub remote and Pages address: not created yet.

## Rejected proposals
(none yet)
