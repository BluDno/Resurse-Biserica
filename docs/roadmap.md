# Roadmap proiect TAW (din cursurile 1-6)

Sursa: TAW1-6.md. Stack: Docker Compose, Yarn 4, Vite 8, Tailwind 4, Vue 3 (Composition API, `<script setup>`, JavaScript). Node și Yarn rulează DOAR în container (`docker compose exec app ...`), niciodată npm și nimic pe gazdă.

## Reguli de lucru (din cursuri)
- Delegi (agentul face prima variantă) / Verifici (diff + rulezi aplicația) / Decizi (tu; notezi în repo).
- Ordinea pe funcționalitate: specificație (aprobată) -> plan (aprobat) -> cod -> teste Playwright -> verificare -> decizii -> ai-log.
- Un task = o sesiune. Commit-uri mici. Fără secrete în prompt.
- AGENTS.md mic (~40 rânduri, doar ce e nestandard + indexul "Where to look"). Restul în docs/.
- Lecțiile după greșeli reale merg în docs/ (hard-rules, testing, dev-environment, decisions), nu în AGENTS.md.
- Test care pică: se repară aplicația, nu testul.
- Declarația AI în docs/ai-log.md, 4 puncte: generat de AI / scris de mine / verificat (de mine vs. de teste separat) / decis.
- Evaluare: proiect 50% (4 statusuri), prezentare orală 10 min, "ce nu poți explica nu se punctează".

## Structura țintă a repo-ului
```
AGENTS.md  (CLAUDE.md -> @AGENTS.md)    bin/check (+ bin/check.cmd)
.agents/skills/<nume>/SKILL.md           .docker/Dockerfile  compose.yaml
.yarnrc.yml  package.json  yarn.lock     vite.config.js  index.html
.github/workflows/deploy-pages.yml
docs/: state.md, decisions.md, ai-log.md, hard-rules.md, architecture.md,
       dev-environment.md, testing.md, conventions.md, workflow.md,
       specs/ (TEMPLATE.md + câte una pe funcționalitate), mockups/
src/: main.js, App.vue, router.js, views/, components/, style.css
tests/ (Playwright)
```

## Pașii

### Faza 0 - Fundația (acum)
1. [ ] Decizie: tema proiectului (3 criterii: destule ecrane, date proprii pentru DB, mai mulți utilizatori) -> docs/decisions.md
2. [ ] Repar/inițializez git, .gitignore (node_modules/, dist/, .yarn/* cu excepții, test-results/), push pe GitHub
3. [ ] Mediul cursului: compose.yaml, .docker/Dockerfile, .yarnrc.yml, package.json există deja; `docker compose up -d`, verific node 24.22.1 / yarn 4.18.1
4. [ ] Configurare agent: AGENTS.md, CLAUDE.md, docs/* (state, decisions, hard-rules, testing, conventions, dev-environment, workflow, architecture), docs/specs/TEMPLATE.md, bin/check
5. [ ] Skill-uri în .agents/skills/: write-spec, plan-feature, browser-tests, unit-tests, deploy-pages (doar manual), ai-log-draft + rândul din AGENTS.md către .agents/skills/
6. [ ] Toggl: proiect creat, cronometru la fiecare sesiune

### Faza 1 - Macheta (înainte de cod)
7. [ ] Wireframe-uri Excalidraw pentru TOATE ecranele (orientativ >= 10), în docs/mockups/ (.excalidraw + PNG), cu săgeți între ecrane; desktop + telefon pentru paginile responsive

### Faza 2 - Aplicația Vue (Status 1)
8. [ ] Vite + Tailwind (@theme cu culoarea brand) + Bootstrap Icons; meta viewport; `yarn build` trece
9. [ ] Vue: `yarn add vue`, `yarn add -D @vitejs/plugin-vue`, `vue()` în vite.config.js cu `features: { optionsAPI: false }`, index.html doar `<div id="app">`, main.js cu createApp; regula Vue 3 în AGENTS.md
10. [ ] Pentru fiecare ecran, bucla: spec -> plan -> cod -> teste -> verificare 375px și 1280px -> decizii -> ai-log
11. [ ] Cel puțin 3 ecrane în src/views/, fiecare cu ruta lui (Vue Router, `createWebHashHistory`)
12. [ ] Reactivitate: formular cu v-model + eroare cu v-if; listă cu v-for din ref, `:key="id"`, adaugă/șterge
13. [ ] Cel puțin 5 componente proprii în src/components/, cu props (în jos) și emits (în sus)
14. [ ] GitHub Pages prin workflow (`/deploy-pages`, Settings > Pages > Source: GitHub Actions), `base: ""`, adresa în README.md
15. [ ] Pregătire prezentare: ai-log >= 5 intrări, decisions >= 3, raport Toggl exportat

### Faza 3 - Status 2 (21 ianuarie 2027; cursurile 7+ nu sunt încă în folder)
16. [ ] computed / watch; Pinia (date între ecrane); PWA + LocalStorage
17. [ ] ESLint + Prettier, lint în CI (GitHub Actions); guard-uri în repo
18. [ ] Declarația AI la zi

### Semestrul 2 (din slide-ul de roadmap, detalii când apar cursurile)
- Status 3 (8 aprilie): API Express în TypeScript, Sequelize + MySQL (în compose), front-end migrat la TypeScript, server MCP peste propriul API
- Status 4 (3 iunie): JWT + refresh, WebSocket, Capacitor (iOS/Android), teste Vitest + coverage în CI, evaluarea agentului

## Capcane notate din cursuri
- Agentul propune des: version "3.8", node:18, npm, Options API (Vue 2), `--host` lipsă. Verific tot.
- Vite în Docker: `--host` obligatoriu; polling activ (CHOKIDAR_*); portul 5173 liber.
- `yarn dev` și `yarn preview` pe același port 5173: oprește întâi dev.
- Clase Tailwind scrise întregi, nu construite din string-uri.
- Tablou fără ref = lista nu se actualizează; `.value` în script, fără în template.
- `v-model` pe prop = greșit; folosește `:checked` + emit.
- Fără `.prevent` pe @submit, pagina se reîncarcă. Fără `novalidate`, validarea browserului blochează login().
