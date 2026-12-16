joi, 29 octombrie 2026
Tehnologii și $ docker compose up -d
aplicații web
localhost:5173
Curs 4: Docker Compose, Yarn, Vite
și Tailwind
lect. univ. dr. Radu Balog-Crișan · Universitatea Emanuel din Oradea

Înainte să începem
Tema de la cursul 3: skill-urile proiectului tău. Cine a testat un skill într-o sesiune
nouă?
Cine are deja Docker Desktop instalat?
Mâine, vineri, la 12:00: testul pe cursul 2
Google Classroom: TWA 1, codul wpgeui7w
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 02 / 43

Unde am rămas
Cursurile 2–3: repo-ul proiectului e pregătit pentru agent: Repo-ul proiectului există azi
AGENTS.md, docs/, specificațiile, docs/ai-log.md, skill-urile
proiect/
din .agents/skills/
├── .agents/skills/
├── .docker/Dockerfile
Ce lipsește: locul în care rulează codul. La cursul 2 ai scris în ├── AGENTS.md
├── bin/check
AGENTS.md „încă nu am cod”
├── compose.yam l
├── docs/
Azi, patru unelte: ├── index.htm l
├── package.json
Docker Compose: unde rulează Yarn 4: cu ce pachete
├── src/
Vite 8: cum îl servești ș i Tailwind 4: cum arată
├── vite.config.js
îl construiești
└── .yarnrc.yml
Mâine, la laborator: Task List, aplicația laboratorului, pornește cu o comandă, la orice coleg.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 03 / 43

„La mine merge”
Tu: Windows, Node 24. Colegul: macOS, Node 20. Serverul: Linux,
| Tu  | Colegul | Serverul |
| --- | ------- | -------- |
Node 22
| Windows | macOS   | Linux   |
| ------- | ------- | ------- |
| Node 24 | Node 20 | Node 22 |
Aceeași aplicație: la tine merge, la coleg dă erori, pe server
nu pornește
| merge | dă erori | nu pornește |
| ----- | -------- | ----------- |
Varianta veche: o listă de pași de instalare, pe care fiecare o
urmează puțin altfel cu Docker
| container | container | container |
| --------- | --------- | --------- |
Docker: nu descrii cum se instalează. Împachetez i
| Node 24 | Node 24 | Node 24 |
| ------- | ------- | ------- |
mediul întreg: sistem minimal, Node, unelte. Se
același container, pe toate trei
poartă la fel oriunde.
La curs nu instalezi Node.js pe calculator: node, yarn și vite rulează
în container
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 04 / 43

Container sau mașină virtuală
Mașini virtuale
|     | Mașină virtuală | Container |     |     |     |     |
| --- | --------------- | --------- | --- | --- | --- | --- |
Containere
|                    |                 |                          | aplicație | aplicație |                  |        |
| ------------------ | --------------- | ------------------------ | --------- | --------- | ---------------- | ------ |
| Nucleul sistemului | propriu         | al gazdei, partajat      |           |           | app              | api    |
|                    |                 |                          |           |           | (Vue)            | (Node) |
| Pornire            | zeci de secunde | sub o secundă            | nucleu    | nucleu    |                  |        |
|                    |                 |                          | propriu   | propriu   |                  |        |
|                    |                 |                          |           |           | mysql phpmyadmin |        |
| Dimensiune         | gigaocteți      | zeci, sute de megaocteți |           |           |                  |        |
hypervisor Docker
| Izolare | foarte puternică | puternică, la nive l |     |     |     |     |
| ------- | ---------------- | -------------------- | --- | --- | --- | --- |
de proces
|        |                 |                 | calculatorul |     | un singur nucleu, al gazdei |     |
| ------ | --------------- | --------------- | ------------ | --- | --------------------------- | --- |
| Pentru | alt sistem de   | o aplicație ș i |              |     |                             |     |
|        | operare, întreg | dependențele ei |              |     |                             |     |
Containerul nu pornește un sistem de operare: izolează
un grup de procese.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 05 / 43

Imagine, container, Docker Hub
Imaginea: șablonul, read-only: sistem minimal, Node, biblioteci,

comanda de pornire. Ca o clasă container
Containerul: o imagine pornită. Ca un obiect: din aceeași imagine,
container
imagine
oricâte containere
read-only
container
Docker Hub (hub.docker.com): imaginile publice: node, alpine, mysql,
phpmyadmin. Pornești de la cele marcate Docker Official Image
Eticheta e versiunea: node:24.22.1-alpine3.24 = Node 24.22.1 peste Eticheta, pe bucăți
Alpine Linux 3.24
node :24.22.1-alpine3.24
Fără etichetă înseamnă latest: „cea mai nouă de azi”. Peste imaginea Node sistemul
o lună, alt mediu.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 06 / 43

Instalezi Docker: azi, nu mâine la laborator
Verifici, într-un terminal:
Windows, macOS
terminal
Docker Desktop, de pe docs.docker.com/get-docker. Pe
Windows, accepți WSL 2 (pașii, pe slide-ul următor)
$ docker --version
$ docker compose version
Linux $ docker run hello-world
Hello from Docker!
Docker Engine și pluginul Compose; utilizatorul tău în
grupul docker

„Cannot connect to the Docker daemon”: Docker Desktop
nu e pornit. Îl deschizi și aștepți să devină activ
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 07 / 43

Docker Desktop pe Windows, pas cu pas
1
Verifici: Windows 10 22H2 sau Windows 11 23H2, pe 64 de biți, 8 GB RAM; Ce e ce
în Task Manager → Performance → CPU: Virtualization: Enabled
WSL 2 (Windows Subsystem for Linux): un Linux
2
adevărat, într-o mașină virtuală ușoară pornită de
WSL: PowerShell deschis ca administrator → wsl --install (sau wsl --
Windows. Containerele rulează acolo
update, dacă îl ai); wsl --version arată versiunea; repornești calculatorul
Hyper-V: hypervisorul Windows, cealaltă variantă
3
Instalarea: Docker Desktop Installer.exe de pe docs.docker.com/get- pentru Docker Desktop. Nu o alegem
docker; pe pagina Configuration lași bifat Use WSL 2 instead of Hyper-V; la
Virtualizarea (Intel VT-x, AMD-V): o opțiune a
final, Close procesorului, din BIOS/UEFI. Fără ea nu pornește
WSL 2
4
Prima pornire: Docker Desktop din Start → Accept la Docker Subscription
Docker Desktop: aplicația care pornește Docker în
Service Agreement; contul Docker nu e necesar la curs
WSL 2 și îți dă comanda docker în PowerShell.
Trebuie să fie pornită
5
Verifici: iconul Docker Desktop (balena) din bara de jos, lângă ceas (eventua l
sub ^), arată că rulează; în PowerShell, docker run hello-world → „Hello
from Docker!”
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 08 / 43

Docker Desktop: ce vezi și ce poți face
Docker Desktop Settings
Containers: proiectul task-list, cu containerul lui; Start,
Stop, Delete
Containers
Containers
≈ docker compose stop / down
Images Action
Name Image Port(s)
s 5173:5173: clic, și se deschide aplicația în browser
Volumes = localhost:5173
▾ task-list
Builds Logs: ce scrie containerul: Vite, erorile
task-list-app-1 task-list-app 5173:5173
≈ docker compose logs app
…
Numele, pe bucăți: task-list = proiectul (numele folderului) · app =
Exec: un terminal în container
serviciul din compose.yaml · 1 = primul lui container
≈ docker compose exec app sh
clic pe container:
Images, Volumes: ce ocupă loc pe disc; ștergi ce nu
Logs Inspect Bind mounts Exec Files Stats
mai folosești
VITE v8.3.5 ready Settings (rotița): Resources → WSL integration,
➜ Local: http://localhost:5173/
pe Windows
schiță simplificată, nu captură: aspectul se schimbă de la o versiune la alta
Interfața e ca să vezi ce rulează. La curs,
comenzile le dai în terminal (slide-ul 16).
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 09 / 43

Mediul cursului: patru fișiere
Le pui în rădăcina repo-ului proiectului, lângă AGENTS.md:
rădăcina repo-ului
proiect/
├── .docker/
│ └── Dockerfile imaginea: Node 24 și Corepack
├── compose.yam l containerul: porturi, fișiere, utilizator
├── .yarnrc.ym l Yarn: pachetele în node_modules
└── package.json ce versiune de Yarn
Le iei din Classroom, din mediul-cursului.zip: nu le scri i Oricine clonează repo-ul pornește exact acelaș i
de mână și nu le ceri agentului (vezi de ce pe slide- mediu, cu o singură comandă.
ul 14)
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 10 / 43

Dockerfile: cum se construiește imaginea
.docker/Dockerfile două rânduri
FROM node:24.22.1-alpine3.24
RUN corepack enable yarn
FROM imaginea de la care pornești: Node 24 pe Alpine, cu versiunea fixată exact
RUN o comandă rulată o singură dată, când se construiește imaginea, nu la fiecare pornire
corepack enable yarn comanda yarn trece prin Corepack, care aduce exact versiunea de Yarn cerută de proiect
(slide-ul 18)
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 11 / 43

compose.yaml (1/2): serviciul și terminalul
compose.yaml services: → app:
un singur container, deocamdată. Numele îl folosești în comenzi: docker compose
services:
exec app sh
app:
build: .docker
build: .docker
stdin_open: true
tty: true imaginea se construiește din .docker/Dockerfile
environment:
NODE_ENV: development stdin_open, tty
CHOKIDAR_USEPOLLING: true
țin containerul pornit. Imaginea node pornește interpretorul node; fără terminal, se
CHOKIDAR_INTERVAL: 100
oprește imediat, iar containerul odată cu el
ports:
- "5173:5173" CHOKIDAR_USEPOLLING, CHOKIDAR_INTERVAL
volumes:
Vite verifică singur fișierele, la 100 ms. Pe Windows și macOS, fără ele salvezi și în
- .:/app
browser nu se întâmplă nimic
# exclude
- /app/.git/
working_dir: /app
user: 1000:1000
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 12 / 43

compose.yaml (2/2): porturi, fișiere, utilizator
compose.yaml
"5173:5173" gazdă:container. Vite ascultă în container pe 5173;
services: browserul tău ajunge la el pe localhost:5173
app:
build: .docker .:/app folderul proiectului, montat în container. Nu se copiază
stdin_open: true nimic: editezi în VS Code, containerul vede imediat
tty: true
environment:
/app/.git/ în container, .git apare gol. Git rulează pe calculatorul tău,
NODE_ENV: development
cu cheile și configurarea ta
CHOKIDAR_USEPOLLING: true
CHOKIDAR_INTERVAL: 100
working_dir: /app intri direct în proiect
ports:
- "5173:5173"
user: 1000:1000 nu rulezi ca root; fișierele create în container (de yarn, de
volumes:
Vite) sunt ale tale
- .:/app
# exclude
- /app/.git /
working_dir: /app
user: 1000:1000
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 13 / 43

Moment AI
Un compose.yaml cerut agentului
„Fă-mi un docker-compose pentru un proiect Node compose.yaml al cursului 1 version: "3.8": învechit. Compose î l
tu
ignoră și te avertizează
cu Vite.”
1 services:
app: 2
node:18: fără actualizăr i
agentul exemplu tipic 2 3 build: .docker
din aprilie 2025. Cursul:
stdin_open: true
node:24.22.1-alpine3.24
docker-compose.yml tty: true
environment:
3
npm install: proiectul are Yarn
1 version: "3.8" NODE_ENV: development
5 CHOKIDAR_USEPOLLING: true 4 și yarn.lock; npm își face
services:
CHOKIDAR_INTERVAL: 100 package-lock.json
4 app:
ports:
2 image: node:18-alpine 4
- "5173:5173" Fără user: pe Linux, fișierele create
working_dir: /app volumes:
în container sunt ale lui root
volumes: - .:/app
- .:/app # exclude 5 npm run dev, fără --host și fără
- /app/.git/
- /app/node_modules polling: browserul nu primește
working_dir: /app
ports: niciun răspuns; pe Windows, nic i
4 user: 1000:1000
- "5173:5173" reîncărcarea nu merge
3 5 command: sh -c "npm install && npm run dev"
Modelul răspunde cu ce a văzut cel mai des la antrenare, nu cu ce e la zi. Versiunile le verifici tu.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 14 / 43

Moment AI
Agentul lucrează în container
Agentul rulează comenzile în terminalul calculatorului tău.
De aceea îi spui în repo, nu în chat:
Ca să ajungă în container: docker compose exec app yarn …
AGENTS.md, la „Non-standard”:
Un npm install pe calculatorul tău, de la tine sau de la
agent, face package-lock.json lângă yarn.lock, iar pe
- Node and Yarn run only in the container:
Windows și macOS pune în node_modules pachete
docker compose exec app <command>.
compilate pentru alt sistem: în container, Vite nu Never npm, never on the host.
mai pornește
docs/dev-environment.md: cum pornești, cum oprești,
Când îi ceri ceva nou, îi dai fișierele din repo și versiunile, nu adresa, problemele care chiar au apărut
„un proiect Node cu Vite”
Ce e în repo, agentul vede. Ce nu e, ghicește din datele de antrenare.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 15 / 43

Comenzile docker compose
Comanda Ce face
docker compose up -d construiește imaginea (prima dată) și pornește containeru l
în fundal
docker compose exec app sh un terminal în containerul app
docker compose down oprește și șterge containerul; fișierele proiectului rămân
docker compose build reconstruiește imaginea, după ce ai schimbat Dockerfile
docker compose ps · docker compose logs app ce rulează · ce a afișat containerul
Le rulezi în terminalul calculatorului tău, în folderul cu compose.yaml
down șterge containerul: ce ai pus în afara lui /app se pierde.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 16 / 43

O zi de lucru: calculatorul tău și containerul
1
Calculatorul tău docker compose up -d Containerul app
2
terminalul, VS Code, Git, docker compose exec app sh /app $
browserul (localhost:5173)
3 lucrezi: yarn dev, editezi în VS Code, vezi în browser yarn
yarn add …
git add
4
exit yarn dev
git commit
git push yarn build
5
docker compose down
Git pe calculatorul tău. Node și Yarn în container.
O singură comandă, fără să intri în container: docker compose exec app yarn build
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 17 / 43

Yarn 4: per proiect, prin Corepack
Managerul de pachete descarcă bibliotecile din
package.json
registrul npm, le ține versiunile și rezolvă dependențele
{
dependențelor
"packageManager": "yarn@4.18.1"
Node vine cu npm; cursul folosește Yarn 4. Conceptele
}
sunt aceleași (și la pnpm)
Yarn nu se instalează global: package.json spune package.json Corepack yarn 4.18.1
versiunea, Corepack o aduce
La prima comandă yarn din container, Corepack
descarcă exact 4.18.1 (răspunzi Y). Toți colegii au
aceeași versiune
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 18 / 43

Comenzile Yarn
Comanda Ce face
yarn (sau yarn install) instalează tot ce e în package.json, în versiunile din yarn.lock
yarn add pachet adaugă o dependență a aplicației
yarn add -D pachet adaugă o unealtă de dezvoltare
yarn remove pachet scoate un pachet
yarn upgrade-interactive alegi din listă ce pachete actualizezi
yarn dev, yarn build rulează un script din package.json
yarn dlx pachet rulează un pachet fără să-l adaugi în proiect (ca npx)
Toate, în terminalul containerului
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 19 / 43

package.json: cartea de identitate a proiectului
package.json după laborator
dependencies
codul lor ajunge în aplicație
{
"packageManager": "yarn@4.18.1",
devDependencies
"type": "module",
"scripts": { unelte, doar la dezvoltare și la build
"dev": "vite --host",
"build": "vite build", scripts
"preview": "vite preview --host --port 5173"
comenzile cu nume scurt (slide-ul 24)
},
"devDependencies": {
"type": "module"
"vite": "^8.3.5"
import și export (slide-ul 25)
},
"dependencies": {
"@tailwindcss/vite": "^4.3.3",
"bootstrap-icons": "^1.13.2", JSON e strict: numai ghilimele duble, fără virgulă
"tailwindcss": "^4.3.3"
după ultimul element.
}
}
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 20 / 43

Versiuni semantice
MAJOR.MINOR.PATCH, de exemplu 4.3.3:
| 4     |     | 3     | 3     |     |
| ----- | --- | ----- | ----- | --- |
| MAJOR |     | MINOR | PATCH |     |
schimbări incompatibile funcționalități noi, compatibile corectări
| În package.json | Acceptă                             |     |     |            |
| --------------- | ----------------------------------- | --- | --- | ---------- |
| 4.3.3           | exact 4.3.3                         |     |     | fixă       |
| ~4.3.3          | de la 4.3.3 până la 4.4.0, exclusiv |     |     | doar PATCH |
^4.3.3
|     | de la 4.3.3 până la 5.0.0, exclusiv |     |     | MINOR și PATCH |
| --- | ----------------------------------- | --- | --- | -------------- |
^ e implicit la yarn add. Excepție: ^0.9.1 acceptă doar până la 0.10.0, exclusiv
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 21 / 43

yarn.lock și .yarnrc.yml
yarn.lock .yarnrc.yml
versiunea exactă instalată pentru fiecare pachet, inclusiv un singur rând:
pentru dependențele lui. Intră în Git; nu se editează de
nodeLinker: node-modules
mână; după un git pull care îl schimbă: yarn
Pachetele stau în node_modules, ca la npm. Implicit, Yarn
4 folosește Plug'n'Play, fără node_modules, dar unele
unelte nu merg cu el: extensiile VS Code, unele versiun i
Tailwind, Capacitor
.gitignore: node_modules/ și dist/ sunt deja în șablon; adaugi .yarn/*, cu excepțiile din fișa laboratorului
package.json spune ce accepți. yarn.lock spune ce ai instalat de fapt.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 22 / 43

De ce un build tool
În anul 1: HTML, CSS și JavaScript încărcate direct, Tailwind de pe CDN. Merge pentru pagini mici. Apoi:
1
import { createApp } from "vue": browserul nu știe unde e pachetul vue
2
.vue, TypeScript, Tailwind: browserul nu le înțelege
3
Sute de module în producție: trebuie împachetate, micșorate, fără codul nefolosit
4
O versiune nouă: browserul nu trebuie să folosească fișierele vechi din cache
5
La fiecare salvare, vrei rezultatul imediat în browser
Vite face două lucruri: serverul de dezvoltare (vite) și build-ul pentru producție (vite build → dist/).
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 23 / 43

Vite în container
În terminalul containerului: Ca să nu ții minte opțiunile, scripturile:
containerul app package.json
"scripts": {
/app $ yarn add -D vite
"dev": "vite --host",
/app $ yarn vite --host
"build": "vite build",
"preview": "vite preview --host --port 5173"
Deschizi localhost:5173. Schimbi titlul din index.html, salvezi: }
pagina se schimbă singură
--host e obligatoriu în Docker: fără el, Vite ascultă doar
în interiorul containerului, iar browserul tău nu primește
niciun răspuns
De ce un server: cu dublu-clic pe index.html (file://), modulele nu
se încarcă (slide-ul următor). Pagina o deschizi prin Vite
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 24 / 43

Module și punctul de intrare
index.html
<!doctype html>
<html lang="ro">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Proiectul meu</title>
| <script  | type="module" src="/src/main.js"></script> |     |     |     |     |
| -------- | ------------------------------------------ | --- | --- | --- | --- |
</head>
<body>
<h1>Merge!</h1>
</body>
</html>
src/main.js
|     |     |     | index.html    | Punctul de intrare: pagina încarcă un singur modul;  |     |
| --- | --- | --- | ------------- | ---------------------------------------------------- | --- |
|     |     |     | → src/main.js | el aduce restul                                      |     |
import "./style.css"
|     |     |     | type="module" | fără el, browserul nu acceptă import și export  | (anu l |
| --- | --- | --- | ------------- | ----------------------------------------------- | ------ |
src/style.css inițial, CSS simplu trecut, la Tehnici de programare)
body { font-family: system-ui; margin: 2rem; }
|     |     |     | import | "./style.css": fișierul tău, cu cale. Un pachet (yarn  |     |
| --- | --- | --- | ------ | ------------------------------------------------------ | --- |
h1 { color: #2944c4; }
add): după nume, fără cale, doar prin Vite
| testezi în Docker: | /app $ yarn dev | → localhost:5173 |     |     |     |
| ------------------ | --------------- | ---------------- | --- | --- | --- |
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 25 / 43

Tailwind 4 cu Vite
Anul 1: Tailwind de pe CDN, generat în browser la fiecare încărcare. Acum: la build, doar clasele folosite
containerul app
@theme: tema proiectului (culori, fonturi, praguri), scrisă direct
în CSS, în src/style.css
/app $ yarn add tailwindcss @tailwindcss/vite
--color- spune „culoare”, brand e numele tău. Tailwind face din
src/style.css el toate clasele de culoare:
bg-brand text-brand border-brand …
@import "tailwindcss";
La fel: --font-titlu → clasa font-titlu; --breakpoint-3xl →
@theme { prefixul 3xl:
--color-brand: #2944c4;
Rămâne și variabilă CSS obișnuită: var(--color-brand)
}
Clasa se scrie întreagă: "bg-" + culoare + "-500" nu
apare nicăieri, deci nu se generează.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 26 / 43

vite.config.js: când ai nevoie de el
vite.config.js
fără fișier Vite merge cu valorile implicite (slide-ul 25)
import { defineConfig } from "vite"
plugins ce adaugi peste Vite: azi Tailwind, la cursu l
import tailwindcss from "@tailwindcss/vite" 5 Vue
defineConfig nu face nimic la rulare: editorul îț i
export default defineConfig({
sugerează opțiunile
plugins: [tailwindcss()],
}) e un modul import sus, export default jos, ca main.js
în rădăcina proiectului, lângă package.json
Mai târziu, tot aici:
base pentru GitHub Pages (cursul 5) · server.host în loc de --host ·
server.watch.usePolling
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 27 / 43

Responsive cu Tailwind: întâi telefonul
Prefixele de ecran ale Tailwind. Fără prefix: clasa merge pe toate
ecranele. Cu prefix: de la pragul acela în sus
|     | sm: | md: | lg: | xl: | 2xl: |
| --- | --- | --- | --- | --- | ---- |
Prefix
localhost:5173
| De la | 40rem  | 48rem  | 64rem   | 80rem   | 96rem   |
| ----- | ------ | ------ | ------- | ------- | ------- |
|       | 640 px | 768 px | 1024 px | 1280 px | 1536 px |
<div class="grid gap-6 md:grid-cols-3">
pe telefon, cardurile unul sub altul; de la 768 px, trei pe rând
sm: nu înseamnă „pe telefon”, ci „de la 640 px”. Ce e pentru telefon se scrie
fără prefix:
375 px 1280 px
| ✗  sm:text-center            | centrează doar de la 640 px |                                            |     |     |     |
| ---------------------------- | --------------------------- | ------------------------------------------ | --- | --- | --- |
| ✓  text-center sm:text-left  |                             | centrat pe telefon, la stânga de la 640 px |     |     |     |
Cere <meta name="viewport"> în <head> (slide-ul 25). Fără el, telefonul se
poartă ca un ecran de circa 980 px: se aplică deja md: (de la 768 px), iar pagina
apare micșorată, cu text mărunt
Verifici: F12, Ctrl+Shift+M, la 375 px și la 1280 px
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 28 / 43

Bootstrap Icons și Flowbite
containerul app
bi-heart-fill
text-2xl text-red-600
/app $ yarn add bootstrap-icons
Importul, o singură dată, în src/main.js: import "bootstrap-
Flowbite (flowbite.com)
icons/font/bootstrap-icons.css"
componente gata făcute cu Tailwind: carduri,
În pagină: <i class="bi bi-heart-fill text-2xl text-red-600"></i>: icoana ia
formulare, bare de navigare. Copiezi HTML-ul,
culoarea și mărimea din Tailwind, ca textul
citești clasele, le potrivești pe macheta ta
Peste 2 000 de icoane pe icons.getbootstrap.com; fiecare are codu l
de copiat
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 29 / 43

yarn build: versiunea de publicat
/app $ yarn build pagina cu Tailwind și icoana
vite v8.3.5 building client environment for production...
✓ 6 modules transformed.
dist/index.html 0.49 kB │ gzip: 0.32 kB
dist/assets/bootstrap-icons-DJdhg9lH.woff2 134.01 kB
dist/assets/bootstrap-icons-BHUGvtHM.woff 180.28 kB
dist/assets/index-lH-ysl1_.css 85.44 kB │ gzip: 15.46 kB
dist/assets/index-CvxDCQ7f.js 0.67 kB │ gzip: 0.38 kB
✓ built in 300ms
dist/ e ce publici: HTML, CSS ș i Amprenta din nume (-lH-ysl1_) se bootstrap-icons…woff2: fontu l
JavaScript gata pentru browser schimbă la fiecare modificare: icoanelor. dist/ nu intră în Git: îl refac i
browserul nu folosește fișiere vechi cu yarn build
yarn dev cât lucrezi, yarn build când publici.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 30 / 43

yarn preview: verifici ce publici
| containerul app |     |     | dist/index.html | în <head>, scris de Vite |
| --------------- | --- | --- | --------------- | ------------------------ |
/app $ yarn build  <script type="module" crossorigin
  src="/assets/index-CvxDCQ7f.js"></script>
/app $ yarn preview
<link rel="stylesheet" crossorigin
➜  Local:   http://localhost:5173/
  href="/assets/index-lH-ysl1_.css">
Ce servește După o modificare Vite a rescris căile: în dist/, pagina încarcă fișierele cu amprentă,
nu /src/main.js
| yarn dev | sursele: index.html,  | se vede imediat,  |     |     |
| -------- | --------------------- | ----------------- | --- | --- |
|          | src/                  | la salvare        |     |     |
Același port, 5173: oprești întâi yarn dev (Ctrl+C).
| yarn preview | dist/: exact ce publici | din nou yarn build |     |     |
| ------------ | ----------------------- | ------------------ | --- | --- |
Dacă yarn dev încă rulează, preview scrie „Port 5173 is in use, trying
another one...” și pornește pe 5174, pe care browserul tău nu îl vede:
din container e publicat doar 5173
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 31 / 43

Laborator Aplicația laboratorului
Task List: o aplicație, tot anul
De azi, laboratorul are o aplicație comună: o construim curs
Pe rând, cu ce aduce cursul
după curs, cu ce învățăm la fiecare. Nu mai pornești de la zero
la fiecare laborator.
azi · Curs 4
pagina de login, în mediul cursului: HTML și Tailwind

Conturi: login, logout, contul tău
Curs 5

Vue: pagina de login devine componentă
Sarcini: liste, adaugi, bifezi, ștergi
cursurile următoare
 lista de sarcini și celelalte ecrane
Administrare: un administrator vede utilizatorii, îi activează
sau îi blochează
semestrul 2
API și baza de date, în același compose.yaml: contur i
reale, administrare
Task List nu înlocuiește proiectul tău. Proiectul îl continui la temă
și îl prezinți la Status; pe Task List încerci întâi, la laborator, ce
învățăm la curs.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 32 / 43

Laborator
Laboratorul, pas cu pas
Vineri, după testul de la 12:00. Lucrezi pe Task List, într-un repo nou: task-list
1
Task List: repo nou din șablon, agentul configurat, bin/check verde slide-ul 34
2
Mediul cursului: cele patru fișiere din Classroom, up -d, exec app sh, versiunile slide-ul 35
3
Vite: yarn add -D vite, scripturile, index.html, yarn dev slide-urile 24–25
4
Tailwind și Bootstrap Icons, apoi yarn build slide-urile 26–30
5
Agentul află de container: docs/dev-environment.md, AGENTS.md, bin/check slide-ul 36
6
Pagina de login, cu Tailwind, dintr-o specificație mică slide-urile 37–38
7
Commit, apoi intrarea din docs/ai-log.md slide-ul 39
Ce spune agentul pe slide-uri e un exemplu: la fiecare student va fi altfel. Acasă, aceiași pași pe proiectul tău (tema).
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 33 / 43

Laborator Pasul 1 din 7 · Task List
Repo nou și agentul, apoi Docker
1 Repo din șablon După pasul 1 agentul
„Use this template” pe github.com/Emanuel-University/ai-agent-template → task-list, în
contul tău; îl clonezi task-list/
├── .agents/skills/
├── AGENTS.md
2 Agentul, ca la cursul 2, pe scurt
├── README.md
„Urmează pașii din README.md și completează AGENTS.md și docs/ pentru Task List: o
├── bin/check
aplicație de to-do cu conturi, sarcini și administrare. Încă nu are cod; azi facem pagina de
└── docs/
login, cu Tailwind. Întreabă-mă ce nu știi.”
Fără cod încă. Mediul vine la
→ răspunzi la întrebări, citești diff-ul. Skill-urile: din exemple-skills.zip în .agents/skills/
pasul 2.
3 Gata de Docker
bin/check verde, commit și git push; Docker Desktop pornit, docker run hello-world merge
„Încă nu am cod” în AGENTS.md e corect azi: pasul 5 îl schimbă, după ce proiectul pornește în container.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 34 / 43

Laborator Pasul 2 din 7
Mediul cursului
Dezarhivezi mediul-cursului.zip din Classroom (cele patru fișiere) în rădăcina repo-ului task-list și completezi .gitignore. Apoi, în
terminalul calculatorului tău:
calculatorul tău
Pe calculatorul tău: git add . și
$ docker compose up -d
git commit -m "Add the course's Docker environment"
$ docker compose exec app sh
În container:
containerul app
/app $ node --version
v24.22.1
/app $ yarn --version
! Corepack is about to download https://repo.yarnpkg.com/4.18.1/packages/yarnpkg-cli/bin/yarn.js
? Do you want to continue? [Y/n] Y
4.18.1
Nu merge? docker compose ps · docker compose logs app · „port is already allocated”: oprești celălalt proiect sau pui "5174:5173"
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 35 / 43

Laborator Pasul 5 din 7 · Agentul află de container
Delegi: documentația mediului
tu Promptul agentul Scrie, tu citești
Prea vag: „scrie documentația pentru Docker” Exemplu: la fiecare student va fi altfel.
agentul „Am completat docs/dev-environment.md,
„Proiectul rulează acum în Docker. Citește compose.yaml, .docker/Dockerfile
am adăugat rândul în AGENTS.md și build-u l
și package.json. Completează docs/dev-environment.md: ce trebuie instalat,
în bin/check.”
cum pornești și oprești proiectul, adresa, cum rulezi o comandă yarn. Node
și Yarn rulează numai în container, prin docker compose exec app. Adaugă
agentul „La «Common problems» am pus trei probleme
un rând despre asta la «Non-standard» din AGENTS.md și actualizează ce
frecvente cu Docker.”
nu mai e adevărat acolo. În bin/check, la «Project», rulează yarn build în
container. Întreabă-mă ce nu știi. Nu schimba alte fișiere.” tu „Nu: acolo intră doar ce mi s-a întâmplat mie.
Scoate-le, o scriu eu pe a mea.”
Ce citești în diff: comenzile sunt cele din compose.yaml (serviciul app, portul 5173)
nicăieri npm și nicio comandă node sau yarn pe calculatorul tău „încă nu am cod” a dispărut din AGENTS.md bin/check verde, cu yarn build
Testul, într-o sesiune nouă: „Cum pornesc proiectul?” → găsește docs/dev-environment.md · „Adaugă biblioteca dayjs.” → întreabă întâi, apo i
propune docker compose exec app yarn add dayjs
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 36 / 43

Laborator Pasul 6 din 7 · Task List
Pagina de login, cu Tailwind
În același repo, task-list: containerul pornit, agentul știe de el (pasul 5).

Task List
1 Întâi macheta, în Excalidraw opțional azi
E-mail
o desenezi pe excalidraw.com, o exporți ca PNG în docs/mockups/login.png; în AGENTS.md, un rând
pentru docs/mockups/. Cu AI: slide-ul următor. La proiect e obligatorie (Status 1)
Parolă
2 O specificație mică
„Pagina de login pentru Task List, după docs/mockups/login.png, cu Tailwind și Bootstrap Icons: e-mail,
parolă, butonul «Intră». Fără server deocamdată. Întreabă-mă ce nu e clar.” Intră
→ write-spec întreabă, scrie docs/specs/login.md; tu o aprobi
macheta ta, cam așa:
3 Planul, codul, apoi o vezi
trei elemente
plan-feature → „Construiește.” → yarn dev: localhost:5173, la 375 px și la 1280 px; commit și git push
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 37 / 43

Laborator Pasul 6 din 7 · Macheta opțional la laborator
Macheta cu AI, în Excalidraw
A B
Agentul scrie fișierul .excalidraw Text la diagramă: iese un flux, nu un ecran
⋮ la capătul barei → Generate → Text la diagramă · AI
„Fă macheta paginii de login ca fișier
docs/mockups/login.excalidraw, în formatul Excalidraw: un ecran
de telefon, titlul Task List, câmpurile E-mail și Parolă, butonu l
Intră, așezate ca pe ecran. Doar forme și text, fără săgeți ș i Cu același prompt: cutii legate cu săgeți, o
fără cod.” diagramă de flux. Nu e o machetă.
E bun pentru fluxuri: login → lista de sarcin i
Tragi fișierul pe excalidraw.com, îl corectezi, apoi exporți
→ administrare.
login.png în docs/mockups/.
Structură-de-fire la cod (Wireframe to code), din același meniu,
AI-ul dă o primă variantă; macheta o decizi tu. La proiect, merge invers: din schiță face cod. Aici nu-l folosim: codul îl scrie
macheta e cerință la Status 1. agentul, din specificație.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 38 / 43

Laborator Pasul 7 din 7 · Notezi exemplu
Commit și docs/ai-log.md
docs/ai-log.md scris de tine
Commit
„Add the login page” ## 2026-10-30: The course environment and the login page
- Generated by AI: docs/dev-environment.md, the Non-standard line in
apoi git push
AGENTS.md and the build step in bin/check, from compose.yaml; the
login page, with write-spec and plan-feature.
- Written by me: the four environment files, copied from the course;
Intrarea din docs/ai-log.md
the real problem in Common problems; the entry in docs/decisions.md.
- Verified by me: new session: "how do I start the project?" found
din ciorna agentului (skill-ul ai-log-
docs/dev-environment.md; "add dayjs" asked first and proposed
draft), corectată și scrisă de tine
docker compose exec. The login page at 375 px and at 1280 px.
- Verified by tests: bin/check green, with yarn build.
- Decided: Node and Yarn only in the container; removed the generic
problems the agent put in Common problems.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 39 / 43

Tema: proiectul tău pornește cu o comandă
Faci pe proiectul tău ce am făcut la laborator pe Task List, plus prima pagină din macheta ta.
Mediul Prima pagină, din macheta ta
1 3
Cele patru fișiere, Vite, Tailwind, Bootstrap Icons; yarn Macheta ca PNG în docs/mockups/; specificația cu
build trece write-spec, aprobată; codul cu plan-feature
2 4
docs/dev-environment.md completat, cu o Verificată la 375 px și la 1280 px; bin/check verde, cu
problemă reală la „Common problems”, testat într-o yarn build
sesiune nouă
5 6
În docs/ai-log.md: ce a generat AI-ul, ce ai scris tu, ce Task List: termini ce n-ai terminat la laborator (pagina
ai verificat, ce ai decis de login, commit, ai-log.md)
Până joi, 5 noiembrie · recomandat · la Status 1 contează ce e în repo
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 40 / 43

De făcut
Până mâine și până joi, 5 noiembrie
| Până mâine | La laborator mâine | Până joi, 5 noiembrie |
| ---------- | ------------------ | --------------------- |
recomandat
| Docker Desktop instalat, docker  | testul pe cursul 2, la 12:00 |     |
| -------------------------------- | ---------------------------- | --- |
run hello-world merge
|     | Task List: repo nou și agentul | tema (slide-ul anterior) |
| --- | ------------------------------ | ------------------------ |
mediul cursului, Vite, Tailwind
docs/dev-environment.md ș i
testul în sesiune nouă
pagina de login
commit și docs/ai-log.md
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 41 / 43

Curs 5 Săptămâna viitoare
Vue: primul proiect
Proiectul tău devine aplicație Vue: create-vue în același container, <script setup>,
ref(), evenimente
GitHub Pages prin workflow: se publică dist/
Momentul AI: cursul e pe Vue 3, dar agentul propune des cod în stil Vue 2 (Options API); cum cer i
explicit Vue 3 cu <script setup>
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 42 / 43

Întrebări de verificare
(pentru testul de vineri, 6 noiembrie)
1. Prin ce diferă un container de o mașină virtuală? De ce 6. Ce versiuni acceptă "vue": "^3.5.44"? Dar "vue": "~3.5.44"?
pornește mult mai repede? Acceptă ^3.5.44 versiunea 4.0.0?
2. Completează: o imagine este pentru un container ce este o 7. De ce pui yarn.lock în Git? Ce rulezi după ce un coleg a
______ pentru un ______. Ce înseamnă node:24.22.1- adăugat un pachet nou?
alpine3.24 și de ce nu folosim node:latest?
8. Serverul Vite pornește în container, dar browserul nu
3. Ce se întâmplă dacă ștergi stdin_open: true și tty: true din deschide localhost:5173. Care e cauza cea mai probabilă ș i
compose.yaml și rulezi docker compose up -d? cum o rezolvi?
4. În ports, rândul - "8080:5173": ce înseamnă fiecare număr? 9. De ce nu apare clasa bg-green-500 în CSS, dacă în cod scrii
La ce adresă deschizi aplicația? "bg-" + color + "-500", cu color = "green"?
5. Ce face volumul - /app/.git/? Unde rulezi comenzile Git ș i 10. Agentul îți dă un compose.yaml cu version: "3.8", node:18
unde comenzile yarn? și npm install. Ce schimbi și de unde vin greșelile?
Sunt întrebări-model: îți arată tipul de întrebări. La test pot apărea și altele, din aceeași materie.
Tehnologii și aplicații web · Curs 4 · 29 octombrie 2026 43 / 43