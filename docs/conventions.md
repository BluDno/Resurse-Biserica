# Conventions

- Vue 3, Composition API, `<script setup>`, JavaScript. Tailwind classes written in full (never built from strings).
- Screens in src/views/ (named XxxView.vue), reusable blocks in src/components/ (two-word names, e.g. SongCard).
- `v-for` always with `:key` on the id, never the index. Children never change a prop: they emit an event.
- User-facing texts in Romanian; code, comments, docs, commits in English.
- Branch: main. Small commits, one change each. Message: imperative, short ("Add the song page").
- Specs in docs/specs/<feature>.md, one per feature, before the code.
