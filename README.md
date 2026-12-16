# BBSO Resources

Web platform where the BBSO church sells its sheet music, tracks and instrument courses, organized by song.

Live site: https://bludno.github.io/Resurse-Biserica/

## Run locally

```
docker compose up -d
docker compose exec app yarn dev
```

Open http://localhost:5173. Node and Yarn run only in the container.

## Stack

Vue 3 (Composition API), Vue Router, Vite, Tailwind CSS, Docker. Docs for humans and agents are in `docs/`.
