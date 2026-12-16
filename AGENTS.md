# BBSO Resources

Web platform where the BBSO church sells its sheet music, tracks and instrument courses, organized by song. Vue 3 + Vite + Tailwind, in Docker.

## Non-standard
- Node and Yarn run only in the container: `docker compose exec app <command>`. Never npm, never on the host.
- Vue 3 with the Composition API only: `<script setup>`, `ref()`, JavaScript (no TypeScript). Never the Options API (`export default { data() }`).
- No server yet: data lives in the browser (`ref`). Interface texts in Romanian; code, docs and commits in English.
- Every resource belongs to exactly one song.

## Structure
src/ views, components, router · docs/ knowledge · .agents/skills/ procedures · tests/ browser tests

## Where to look
- docs/state.md: first, in every session
- docs/roadmap.md: when you plan what comes next
- docs/project.md: before you plan a feature or a new screen
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: before you run any command
- docs/testing.md: before you say something works
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you publish or open a pull request
- docs/architecture.md: before you add a file or a dependency
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/mockups/: the screen mockups, before you build a screen
- docs/ai-log.md: the human's own AI log; read it, never edit it
- .agents/skills/: procedures, one folder each; read the description at the top of each SKILL.md and follow the one that matches the task
