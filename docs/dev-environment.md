# Dev environment

Needs: Docker Desktop running (on Windows, with WSL 2), Git, VS Code with the Vue (Official) extension. Node and Yarn are not installed on the host.

## Start and stop
- `docker compose up -d`: builds the image the first time and starts the container `app`.
- `docker compose exec app sh`: a terminal inside the container.
- `docker compose down`: stops and removes the container. Project files stay.
- App address: http://localhost:5173 (after `docker compose exec app yarn dev`).

## Yarn commands
Always in the container: `docker compose exec app yarn <command>`.
`yarn add <pkg>` (dependency), `yarn add -D <pkg>` (dev tool), `yarn dev`, `yarn build`, `yarn preview`.
Stop `yarn dev` before `yarn preview`: same port 5173.

## Common problems
- `yarn add` fails with EPERM symlink: Yarn cannot create symlinks on the Windows-mounted folder. Fix (done): `node_modules` is a named Docker volume in compose.yaml. After changing the Dockerfile or compose.yaml run `docker compose up -d --build`.
