joi, 19 noiembrie 2026 localhost:5173
Tehnologii ș i
aplicații web
Curs 5: Vue, primul proiect
lect. univ. dr. Radu Balog-Crișan · Universitatea Emanuel din Oradea
$ yarn dlx create-vue@latest

Înainte să începem
Vineri, 20 noiembrie, la 12:00: testul pe cursul 4 (Docker, Yarn, Vite, Tailwind). Întrebările-model: slide-ul 43
al cursului 4
Joi, 10 decembrie: Status 1, mutat de pe 3 decembrie, ca să intre și reactivitatea și componentele
Tema de la cursul 4: cine are proiectul propriu pornit în Docker, cu prima pagină din machetă?
Google Classroom: TWA 1, codul wpgeui7w
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 02 / 36

Unde am rămas: Task List
La laboratoarele 4: Task List pornește cu docker
task-list/
compose up -d, agentul știe de container, pagina de
├── .agents/skills/
login e în index.html, cu Tailwind și Bootstrap Icons
├── .docker/Dockerfile
├── .github/workflows/deploy-pages.yml *
Ce lipsește: pagina nu se schimbă când scrii sau
├── AGENTS.md ← + regula Vue (slide-ul 29)
apeși ceva. Orice schimbare ar trebui scrisă de mână,
├── compose.yam l
cu document.getElementById ├── docs/ ← login-ul: acum în App.vue
├── index.html ← doar <div id="app">
La acest curs: Task List devine aplicație Vue ├── package.json ← + vue, @vitejs/plugin-vue
├── src/
│ ├── App.vue ← nou: pagina de login
│ ├── main.js ← createApp(App)
│ └── style.css
└── vite.config.js ← + vue()
* doar dacă ai rulat /deploy-pages; altfel îl pune skill-ul, la prima
publicare (slide-urile 25–26)
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 03 / 36

Imperativ și declarativ
Imperativ (anul 1): spui cum. După fiecare schimbare a Declarativ (Vue): spui ce. Descrii o singură dată cum
datelor, cauți elementele și le actualizezi tu arată pagina în funcție de date
script.js App.vue
let score = 0 <h1>Scor: {{ score }}</h1>
const title = document.getElementById("title") <p>Ai {{ score }} puncte</p>
const total = document.getElementById("total")
addPoint() doar crește score. Vue vede schimbarea ș i
function addPoint() {
actualizează singur ambele locuri
score = score + 1
title.textContent = "Scor: " + score
total.textContent = "Ai " + score + " puncte"
}
Fiecare funcție care schimbă score actualizează de mână fiecare
loc în care apare. Uiți unul și pagina arată un scor vechi
Ca o formulă în Excel: =A1+B1 se recalculează singură când schimbi A1. În Vue, mecanismul se numește reactivitate.
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 04 / 36

Vue: un framework progresiv
Un framework JavaScript pentru interfețe, construite din componente: fiecare cu HTML-ul, logica și stilurile ei
Progresiv: îl adopți în pași. Poți începe cu Vue pe o bucată dintr-o pagină existentă și ajunge la o aplicație
întreagă, adăugând piesele în plus abia când ai nevoie de ele
Vue 3.5 e versiunea stabilă; Vue 3.6 e în Release Candidate. Vue 2 nu mai are suport din 31.12.2023
Așa îl învățăm și noi: câte o piesă, când apare nevoia
PWA
Pinia
se instalează,
Vue Router
date comune între merge offline
suntem aici
componente
mai multe ecrane
gata reactivitate
blocuri refolosite ecrane, fiecare cu
Vue adresa lui
datele schimbă
Vite
pagina pagina
desenată
build și server,
din date
de la cursul 4
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 05 / 36

DOM: pagina, ca arbore
DOM (Document Object Model): browserul citește HTML-ul și construiește din el un arbore de obiecte, câte unu l
pentru fiecare element
index.html
DOM-ul, în memoria browserului
<div id="app"> document
<h1 id="title">Scor: 3</h1> └─ div#app
<p>Ai 3 puncte</p> ├─ h1#title "Scor: 3"
<button>+1</button> ├─ p "Ai 3 puncte"
</div> └─ button "+1"
Din arbore desenează browserul pagina. Orice schimbare în arbore se vede pe ecran
JavaScript lucrează cu arborele: document.getElementById("title") găsește nodul h1, iar textContent î i
schimbă textul (anul 1, slide-ul 4)
În browser: F12 → Elements arată DOM-ul de acum al paginii, nu fișierul HTML de pe disc
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 06 / 36

Virtual DOM: ideea
Descrii pagina din date. Când datele se schimbă, pagina trebuie adusă la zi: cum, fără s-o refaci de la zero?
DOM-ul real Virtual DOM
Arborele de elemente pe care browserul îl desenează pe Aceeași structură, ca obiecte JavaScript, doar în memorie.
ecran. O schimbare în el îl poate face să recalculeze Nu se vede pe ecran: o poți reface și compara de câte
așezarea și să redeseneze pagina ori vrei
se schimbă încet se reface repede
dacă ar reface toată pagina ce face Vue
lent, iar ce era în curs se pierde: focusul, textul tastat într-un reface doar copia din memorie, o compară cu cea de dinainte
câmp, poziția de scroll și schimbă în pagină doar ce diferă
Principiul: lucrezi pe copia din memorie și atingi pagina reală cât mai puțin.
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 07 / 36

Virtual DOM, pas cu pas
Exemplul de pe slide-ul 4, cu score de la 3 la 4. Un nod din copie: { type: "h1", children: "Scor: 3" }
| 1   | 2   | 3   | 4   |
| --- | --- | --- | --- |
Prima afișare score devine 4 Compară  (diffing) Aplică  (patching)
Din template, Vue face  Vue face un Virtual DOM  Caută ce diferă între cele  În pagina reală schimbă
Virtual DOM-ul, apoi pagina nou, tot în memorie două copii doar diferența
| div  | div  | h1     3 → 4  | div  |
| ---- | ---- | ------------- | ---- |
├─ h1  "Scor: 3"  ├─ h1  "Scor: 4"  p      3 → 4  ├─ h1  text nou
├─ p   "Ai 3 puncte"  ├─ p   "Ai 4 puncte"  button la fel ├─ p   text nou
| └─ button "+1" | └─ button "+1" |     | └─ button neatins |
| -------------- | -------------- | --- | ----------------- |
Seamănă cu git diff: compari versiunea veche cu cea nouă și aplici doar diferența. În pagină ajung două operații, nu o
pagină nouă.
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 08 / 36

Single-File Component: un fișier, trei blocuri
<script setup>: logica, în JavaScript
Component.vue
<template>: HTML, plus {{ }} și directive (@click, v-if)
<script setup>
// logica: date, funcții, importur i <style>: CSS; cu Tailwind, deseori gol
</script>
Browserul nu înțelege .vue: pluginul @vitejs/plugin-
vue îl compilează în JavaScript
<template>
<!-- structura: HTML cu sintaxa Vue --> Împarți codul pe responsabilități (un buton, un
</template> formular), nu pe tipuri de fișiere
<style scoped>
/* aspectul: CSS doar pentru această componentă */
</style>
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 09 / 36

Options API și Composition API
Options API Vue 2 și proiecte vechi Composition API ce folosim noi Options API: codul une i
funcționalități e împrăștiat în data,
Login.vue Login.vue
methods, computed, watch; datele
prin this
<script> <script setup>
export default { import { ref } from "vue"
Composition API: JavaScript
data() {
obișnuit, grupat pe funcționalități
return { email: "" } const email = ref("")
},
methods: { const login = function () { La curs și în proiecte folosim
login() { console.log(email.value) doar Composition API, cu
console.log(this.email) }
<script setup>. Options API î l
}, </script>
recunoști după export default {
},
data() … }
}
</script>
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 10 / 36

create-vue, în container
Unde: pe Task List, la pasul 1 al laboratorului. În
terminal · container
folderul task-list/: docker compose exec app sh,
/app $ yarn dlx create-vue@latest apoi comanda
┌ Vue.js - The Progressive JavaScript Framework
◇ Project name (target directory): Cu numele vue-model, create-vue scrie doar în
│ vue-mode l folderul nou task-list/vue-model/; restul lu i
◇ Use TypeScript? Task List rămâne neatins. Problema de pe slide-
│ No
ul următor apare doar cu numele „.”, adică
◇ Select features to include in your project:
chiar /app
│ none
◇ Select experimental features to include in your project:
yarn dlx descarcă unealta, o rulează și o șterge;
│ none
nu intră în package.json
◇ Skip all example code and start with a blank Vue project?
│ Yes Router, Pinia, Vitest, ESLint: nu le bifăm; le
adăugăm de mână, la cursul fiecăreia
Scaffolding project in /app/vue-model...
└ Done.
„Use TypeScript?” vine cu Yes ales. În
semestrul 1 răspunzi No: TypeScript vine în
semestrul 2
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 11 / 36

Unde scrie create-vue
Contează numele de proiect: create-vue scrie în folderul cu numele acela
vue-model așa facem . „.” înseamnă chiar /app
terminal · container terminal · container
/app $ yarn dlx create-vue@latest /app $ yarn dlx create-vue@latest
◇ Project name (target directory): ◇ Project name (target directory):
│ vue-mode l │ .
… ◇ Current directory is not empty.
Scaffolding project in /app/vue-model... Remove all existing files and continue?
└ Done. │ ○ Yes / ● No
Folder nou: create-vue nu întreabă nimic și scrie doar în Yes golește Task List: AGENTS.md, docs/, .agents/skills/,
vue-model/. Task List rămâne neatins compose.yaml, pagina de login
Regula: Task List are deja Vite, Tailwind și documentele agentului; îi lipsește doar Vue. Generezi un model în vue-model/, îl citești,
aduci de mână ce trebuie, apoi îl ștergi
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 12 / 36

Ce a generat create-vue
vue-model/
Ce lipsește pentru
mediul cursului
├── .vscode/extensions.json extensia Vue (Official)
├── public/favicon.ico copiat neschimbat în dist/
--host la scriptul dev, packageManager,
├── src/
.yarnrc.yml, compose.yaml
│ ├── App.vue componenta rădăcină
│ └── main.js pornește aplicația
├── index.htm l <div id="app"> și scriptu l
├── jsconfig.json aliasul @ = src/, pentru editor
Instalează extensia Vue (Official) în VS
├── package.json vue, @vitejs/plugin-vue, vite
Code: culori, completare și erori în
└── vite.config.js vue(), Devtools, aliasul @
fișierele .vue
Nu îl copiem în Task List
Îl citim și facem de mână cele patru schimbări (slide-ul 15). Copiat, ar
înlocui package.json, index.html și vite.config.js ale lui Task List. Se
copiază doar .vscode/extensions.json; apoi vue-model/ se șterge
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 13 / 36

De la index.html la App.vue
index.html src/main.js src/App.vue
<body> import { createApp } from "vue" <script setup></script>
<div id="app"></div> import App from "./App.vue"
<script type="module" <template>
src="/src/main.js"> createApp(App).mount("#app") <h1>You did it!</h1>
</script> </template>
</body>
createApp(App): aplicația, cu App ca rădăcină. .mount("#app"): o desenează în <div id="app">
Browserul primește o pagină aproape goală; tot ce vezi desenează Vue. Apoi: App.vue → celelalte componente
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 14 / 36

Task List devine Vue: patru schimbări
Nu copiezi fișiere din vue-model/: te uiți în el și faci aceeași schimbare, de mână, în fișierele lui Task List
în vue-model/ vezi în task-list/ faci
package.json /app $ yarn add vue
1
"vue": "…" /app $ yarn add -D @vitejs/plugin-vue
"@vitejs/plugin-vue": "…"
În container. Yarn scrie singur în package.json
vite.config.js
Adaugi aceleași două lucruri în vite.config.js-ul tău: plugins: [vue(),
2
import vue from "@vitejs/plugin-vue"
tailwindcss()]. base: "" rămâne
plugins: [vue()]
index.html
Muți tot ce era în <body> în src/App.vue, fișier nou (slide-ul 16). În
3
<body>
<body> rămâne doar <div id="app"></div>
<div id="app"></div>
src/main.js
4 import { createApp } from "vue" Adaugi aceste trei rânduri în src/main.js-ul tău. Importurile de CSS
import App from "./App.vue" (Tailwind, Bootstrap Icons) rămân
createApp(App).mount("#app")
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 15 / 36

App.vue: pagina de login
E un exemplu: pagina
src/App.vue · <template> · exemplu
ta de login arată altfel.
<template> O muți pe a ta,
<main class="flex min-h-screen items-center justify-center bg-slate-100 p-4">
neschimbată
<form class="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow">
<h1 class="text-2xl font-bold text-brand">
Ce era în <body> se
<i class="bi bi-check2-square"></i> Task List
mută în <template>,
</h1>
<label class="block"> neschimbat
E-mail
Tailwind găsește singur
<input type="email" class="mt-1 w-full rounded-lg border px-3 py-2" />
</label> clasele din fișierele .vue
<label class="block">
Parolă yarn dev: aceeaș i
<input type="password" class="mt-1 w-full rounded-lg border px-3 py-2" /> pagină, desenată acum
</label>
de Vue
<button class="w-full rounded-lg bg-brand py-2 font-semibold text-white">
Intră
</button>
</form>
</main>
</template>
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 16 / 36

Interpolarea: {{ }}
Scrii în template {{ … }}, iar Vue pune acolo valoarea, ca text în pagină
App.vue
<script setup>
pe ecran
const user = "ana@exemplu.ro"
</script>
Te conectezi ca: ana@exemplu.ro
ANA@EXEMPLU.RO
<template>
<p>Te conectezi ca: {{ user }}</p>
Adresă scurtă
<p>{{ user.toUpperCase() }}</p>
<p>{{ user.length > 20 ? "Adresă lungă" : "Adresă scurtă" }}</p>
</template>
între acolade: o expresie nu instrucțiuni
Orice fragment care produce o valoare: o variabilă, un if, for, let x = 1 nu merg aici. Logica mai lungă stă într-o
apel de metodă, a ? b : c funcție din <script setup>
Valoarea apare ca text: un <b> venit din date se vede ca atare, nu îngroșat. Așa nu se poate strecura cod prin date
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 17 / 36

Evenimente: v-on, pe scurt @
Un eveniment e ce face utilizatorul: un clic, o tastă, trimiterea unui formular. Cu @ îi spui lui Vue ce să ruleze atunci
anul 1 · script.js Vue · în template
button.addEventListener("click", login) <button @click="login">Intră</button>
La clic, Vue rulează login. Scrii doar numele funcției,
<button @click="login">Intră</button>
fără paranteze
<button @click="greet('Ana')">Salut</button> Dacă funcția are nevoie de date, o scrii cu paranteze și argumente
La fiecare literă tastată. $event e evenimentul din browser, iar
<input @input="console.log($event.target.value)" />
$event.target.value e textul din câmp
La trimiterea formularului rulează login, iar .prevent oprește
<form @submit.prevent="login">…</form>
reîncărcarea paginii
Alte evenimente pentru câmpuri: keydown, la fiecare tastă apăsată · change, când ieși din câmp
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 18 / 36

Variabila se schimbă, pagina nu
1
App.vue Apeși Intră: rulează login()
2
<script setup> message primește textul nou. În consolă apare „Încă
let message = "Încă nu te-ai conectat."
nu avem server.”
const login = function () {
3
Pe pagină rămâne tot „Încă nu te-ai conectat.”
message = "Încă nu avem server."
console.log(message)
}
De ce? Vue a desenat pagina o dată, la pornire. O
</script>
desenează din nou doar când află că o valoare s-a
<template> schimbat. Despre o variabilă făcută cu let nu are cum
<button @click="login">Intră</button> să afle: nimeni nu-l anunță
<p>{{ message }}</p>
</template>
Soluția, pe slide-ul următor: valoarea o ții în ref(), ca Vue să
afle când se schimbă
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 19 / 36

ref(): Vue află când se schimbă
1
App.vue Apeși Intră: rulează login()
2
<script setup> message.value primește textul nou, iar Vue află
import { ref } from "vue"
3
Pe pagină apare „Încă nu avem server.”
const message = ref("Încă nu te-ai conectat.")
const login = function () {
ref() e o cutie pentru valoare: valoarea stă în .value.
message.value = "Încă nu avem server."
Când schimbi ce e în cutie, Vue află și desenează din
}
nou ce o folosește
</script>
<template> În <script setup> scrii message.value; în template,
<button @click="login">Intră</button>
doar {{ message }}
<p>{{ message }}</p>
ref ține orice: număr, text, tablou, obiect
</template>
Același cod ca pe slide-ul anterior, cu patru schimbări (colorate):
import, const în loc de let, ref(…), .value
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 20 / 36

Login-ul din Task List: ce scrii apare pe pagină
pe ecran
src/App.vue
cât scrii în câmpul E-mail
<script setup>
import { ref } from "vue" ana@exemplu.ro
const email = ref("")
Te conectezi ca: ana@exemplu.ro
const message = ref("")
const login = function () { la clic pe Intră
message.value = Încă nu avem server: ana@exemplu.ro nu
"Încă nu avem server: " + email.value + " nu pleacă nicăieri." pleacă nicăieri.
}
fără reîncărcarea paginii
</script>
<template>
@input pune textul din câmp în email; {{
<form … @submit.prevent="login">
email }} îl arată, literă cu literă
<input type="email" … @input="email = $event.target.value" />
În template: email = …; în
<p class="text-sm text-slate-500">Te conectezi ca: {{ email }}</p>
login: email.value
…
<p class="text-sm">{{ message }}</p>
</form>
</template>
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 21 / 36

Ciclul de viață al unei componente
O componentă se creează, apare în pagină, se schimbă odată cu datele și, la final, dispare. Vue te lasă să rulezi cod în
fiecare dintre aceste momente
1 · se creează 2 · apare în pagină 3 · se actualizează 4 · dispare din pagină
<script setup> onMounted() onUpdated() onUnmounted()
codul de aici rulează o singură elementele există: pornești un după fiecare schimbare a oprești ce ai pornit la pasul 2
dată, înainte ca pagina temporizator, pui cursorul într- datelor, de câte ori e nevoie
să existe un câmp
Ceas.vue · <script setup>
import { onMounted, onUnmounted } from "vue"
let timerId = nul l Ce pornești în onMounted, oprești în
onUnmounted. Altfel ceasul ticăie și după ce
onMounted(() => {
componenta a dispărut
timerId = setInterval(() => console.log("tic"), 1000)
})
onUnmounted(() => clearInterval(timerId))
Documentația oficială, cu diagrama completă a ciclului: vuejs.org/guide/essentials/lifecycle.html
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 22 / 36

Ciclul de viață: toate funcțiile
momentul funcția când rulează la ce o folosești
se creează <script setup> o dată, înainte ca pagina să existe pregătești datele: ref(), funcții
apare în pagină onBeforeMount() chiar înainte; elementele nu există încă rar
onMounted() după ce a apărut; elementele există temporizatoare, focus, date de la server
se actualizează onBeforeUpdate() datele s-au schimbat, pagina încă nu rar
onUpdated() după ce pagina s-a actualizat rar; citești pagina după schimbare
dispare onBeforeUnmount() chiar înainte; componenta încă merge rar
onUnmounted() după ce a dispărut oprești temporizatoare și conexiuni
Pentru cazuri speciale: onErrorCaptured(), când o componentă din interior dă eroare · onActivated() / onDeactivated(), cu <KeepAlive> ·
onRenderTracked() / onRenderTriggered(), doar la depanare · onServerPrefetch(), doar pe server
În Options API, aceleași momente se numesc fără „on”: mounted, updated, unmounted…
Toate funcțiile, în documentația oficială: vuejs.org/api/composition-api-lifecycle.html
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 23 / 36

yarn build cu Vue
terminal · container
/app $ yarn build
vite v8.3.8 building client environment for production...
✓ 12 modules transformed.
dist/index.html 0.39 kB │ gzip: 0.26 kB
dist/assets/bootstrap-icons-DJdhg9lH.woff2 134.01 kB
dist/assets/bootstrap-icons-BHUGvtHM.woff 180.28 kB
dist/assets/index-CJW02TMz.css 88.66 kB │ gzip: 16.20 kB
dist/assets/index-DU1wipLV.js 64.57 kB │ gzip: 25.56 kB
Vue are cod pentru ambele stiluri de API. Cursul folosește doar
Ambele stiluri
Composition API, deci restul poate pleca:
64,57 kB · gzip 25,56 kB
vite.config.js
Doar Composition API
plugins: [vue({ features: { optionsAPI: false } }), tailwindcss()],
56,53 kB · gzip 22,43 kB · −8 kB, 12 %
Atenție: o componentă scrisă cu Options API nu se
mai actualizează pe ecran
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 24 / 36

Skill-ul deploy-pages: publică agentul
E unul dintre skill-urile de la cursul 3 (exemple-skills.zip). Îl pornești doar tu, cu /deploy-pages: agentul nu îl rulează
din proprie inițiativă
ce face agentul, în ordine
.agents/skills/deploy-pages/
1
Verifică: bin/check și testele. Ceva roșu → se oprește, nu publică nimic
├── SKILL.md pașii, pentru agent
└── workflow.ym l copiat în .github/workflows/ 2
Construiește în container: yarn build
3
Pregătește: base: "" în vite.config.js; copiază workflow-ul,
Tu faci o singură dată: pe GitHub, Settings › Pages ›
dacă lipsește
Source: GitHub Actions
4
Publică: git status, commit, git push pe main. Niciodată --force; fără
dist/, node_modules/ sau parole
Prima publicare, pas cu pas: slide-ul următor
5
Verifică pagina live și îți raportează: commit-ul, rularea din
Actions, adresa
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 25 / 36

/deploy-pages: prima publicare
Repo-ul nu are încă .github/workflows/deploy-pages.yml? Atunci prima publicare o face agentul, cu skill-ul
1 · pe GitHub, o dată 2 · în agent 3 · agentul 4 · tu verifici
Settings › Pages › Source: verifică, construiește, pune în fila Actions, „Deploy to
/deploy-pages
GitHub Actions base: "", copiază GitHub Pages” e verde;
o comandă, fără alt text workflow-ul, face commit pagina se deschide la 375
și git push și la 1280 px
ce apare în repo, după skill
De a doua oară, fără skill: orice git push pe main publică din nou,
prin workflow (slide-ul următor)
.github/workflows/deploy-pages.ym l ← nou
vite.config.js ← + base: ""
Adresa: https://<utilizator>.github.io/task-list/
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 26 / 36

GitHub Pages: dist/, prin workflow
Fișierul pus de skill, .github/workflows/deploy-pages.yml, face totul la fiecare git push pe main. Cu Vue, fișieru l
rămâne la fel
| tu  | GitHub Actions | instalează    | construiește | publică |
| --- | -------------- | ------------- | ------------ | ------- |
|     | Node 24        | yarn install  | yarn build   | dist/   |
git push
|                | corepack enable  | --immutable        |            |                       |
| -------------- | ---------------- | ------------------ | ---------- | --------------------- |
| pe ramura main |                  |                    | face dist/ | <utilizator>          |
|                | pregătește Node  | exact ce scrie în  |            | .github.io/task-list/ |
|                | și Yarn          | yarn.lock          |            |                       |
când nu merge
Pages nu publică nimic X roșu la „Install dependencies” Pagină albă, 404 la /assets/…
Settings › Pages › Source: GitHub Actions după yarn add, yarn.lock n-a intrat  lipsește base: "" din vite.config.js
în commit
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 27 / 36


MOMENT AI
Un formular de login cerut agentului
tu „Fă-mi o componentă Vue pentru un formular de login cu e-mail și parolă.”
agentul răspuns tipic, prescurtat: Options API, nu ce folosim noi 1 Semnele: export default, data(), methods, this.;
uneori new Vue({ el: "#app" }) sau vue@2 de
LoginForm.vue
pe CDN
<template>
2
De unde: ani de tutoriale Vue 2 și Options API în
<form @submit.prevent="login">
datele de antrenare
<input v-model="email" type="email" />
<input v-model="password" type="password" />
3
<button type="submit">Login</button> Codul merge, dar noi scriem Composition API,
</form>
cu <script setup> și ref(): îl recunoști și nu
</template>
îl copiezi
<script>
export default {
Cum îl faci pe agent să răspundă cu Composition API: slide-
data() { return { email: "", password: "" } },
ul următor
methods: { login() { console.log(this.email) } },
}
</script>
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 28 / 36


MOMENT AI 1/2 · regula
Cum îl faci pe agent să scrie Composition API
Agentul nu ține minte nimic de la o sesiune la alta. Ce trebuie să știe stă în repo, în AGENTS.md, pe care îl citește la
începutul fiecărei sesiuni
1 · tu 2 · agentul 3 · orice sesiune nouă
îi dai agentului promptul de mai jos scrie regula în AGENTS.md; tu citeșt i citește regula și scrie în
diff-ul stilul proiectului
promptul ce apare în AGENTS.md, la „Non-standard”
„Task List folosește acum Vue 3. Citește package.json, vite.config.js, AGENTS.md
src/main.js și src/App.vue. Adaugă la «Non-standard» din
- Vue 3 with the Composition API only:
AGENTS.md un rând cu regula: Vue 3 cu Composition API (<script
<script setup>, ref(), JavaScript
setup>, ref()), JavaScript, fără TypeScript, clase Tailwind; niciodată
(no TypeScript), Tailwind classes.
Options API. Actualizează în AGENTS.md și în docs/ ce nu mai e
Never the Options API
adevărat. Nu schimba alte fișiere.”
(export default { data() }).
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 29 / 36


MOMENT AI 2/2 · verificarea
Cum îl faci pe agent să scrie Composition API
Regula singură nu ajunge: verifici că agentul o respectă și te aperi dacă tot greșește
| garda · o ai deja  | testul · într-o sesiune nouă | fără repo                          |
| ------------------ | ---------------------------- | ---------------------------------- |
| vue({ features: {  |                              | Într-un chat oarecare, agentul nu  |
„Adaugă sub buton un link «Ai uitat
|   optionsAPI: false } }) |     | are AGENTS.md. Scrii regula direct  |
| ------------------------ | --- | ----------------------------------- |
parola?» care, la clic, arată un mesaj.”
| În vite.config.js, de la build (slide-ul 24).  |     | în prompt: |
| ---------------------------------------------- | --- | ---------- |
Răspunsul bun are <script setup>, ref,
Dacă intră totuși cod Options API,
|     | @click. Vine cu export default { data()  | „Vue 3, Composition API, <script  |
| --- | ---------------------------------------- | --------------------------------- |
componenta apare, dar nu se schimbă
setup>, JavaScript”
}? Regula nu e clară: o repari și repeți
când tastezi: o vezi imediat
Ca la cursul 4: ce e la zi stă în repo, unde îl vede agentul.
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 30 / 36

Tema: Vue în proiectul tău
Până joi, 26 noiembrie (recomandat), în repo-ul proiectului tău:
1
Cele patru schimbări, în proiectul Vite de la tema cursului 4
2
Prima pagină din machetă devine App.vue, cu cel puțin un ref și un eveniment
3
Regula pentru Vue în AGENTS.md, testată într-o sesiune nouă; optionsAPI: false
4
Publicat pe GitHub Pages: <utilizator>.github.io/<proiect>/
5
Intrarea din docs/ai-log.md
Pe Task List: ce n-ai terminat la laborator.
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 31 / 36

Status 1: ce intră (1/2)
Joi, 10 decembrie (mutat de pe 3 decembrie) · pe proiectul tău, în repo-ul lui de pe GitHub · 10 puncte
1
Machetele în Excalidraw: toate ecranele aplicației, orientativ cel puțin 10, în docs/mockups/, ca fișiere 1,5 p
.excalidraw sau PNG exportate
2
Repo-ul pregătit pentru agent: AGENTS.md la zi, docs/state.md, docs/decisions.md cu cel puțin 3 decizii, 1,5 p
docs/specs/ cu specificațiile ecranelor făcute, cel puțin un skill propriu în .agents/skills/, bin/check verde
3
Docker și GitHub Pages: proiectul pornește cu docker compose up -d, docs/dev-environment.md spune cum 1 p
pornești proiectul și cum rulezi yarn în container; aplicația e publicată prin workflow, cu adresa în README.md
4
Ecranele în Vue 3 și Tailwind: cel puțin 3 ecrane din machetă, cu <script setup>, fără Options API (optionsAPI: 2 p
false), bune la 375 și la 1280 px. Fără Router: ecranele se comută cu v-if dintr-un meniu sau stau pe
aceeași pagină
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 32 / 36

Status 1: ce intră (2/2)
5
Reactivitatea: în aceste ecrane, cel puțin un formular cu v- 1,5 p
Prezentarea orală, 10 minute
model, o listă afișată cu v-for dintr-un tablou de obiecte
ținut în ref, o afișare condiționată cu v-if și evenimente care aplicația live, pe GitHub Pages, la 1280 și la
schimbă ce se vede 375 px · o machetă lângă ecranul făcut
după ea · o intrare din ai-log.md: ce a
6
Componentele: cel puțin 5 componente proprii, din blocurile 1 p
generat agentul și ce ai corectat · o decizie
care se repetă în machetă (cursul 7)
din decisions.md și de ce · apoi întrebări pe
7 Toggl, jurnalul AI, commit-urile: timpul lucrat în Toggl, cu 1,5 p orice linie din proiect
raportul exportat; docs/ai-log.md cu cel puțin 5 intrări de la Condiția notei: ce nu poți explica nu
cursul 2 încoace, fiecare în cele patru puncte, cu „Verified by se punctează
me” separat de „Verified by tests”; commit-uri regulate, cu
mesaje clare
la Status 2, joi 21 ianuarie
Vue Router, props și emits, computed ș i
watch, Pinia, PWA, ESLint și Prettier,
guard-urile din repo
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 33 / 36


DE FĂCUT
Până vineri și până la Status 1
Până vineri, 20  La laboratoru l Până joi, 26  Joi, 10 decembrie:
| noiembrie       | de vineri            | noiembrie | Status 1          |
| --------------- | -------------------- | --------- | ----------------- |
| Docker Desktop  | testul pe cursul 4,  |           | machetele: toate  |
recomandat
| pornește | la 12:00 |     | ecranele |
| -------- | -------- | --- | -------- |
tema (slide-ul 31)
| Task List din  | Task List devine Vue |     |     |
| -------------- | -------------------- | --- | --- |
repo-ul cu agentul, un
| laboratorul 4 e în repo,  |     |     | skill propriu |
| ------------------------- | --- | --- | ------------- |
regula pentru Vue în
cu pagina de login
AGENTS.md
3 ecrane în Vue
+ Tailwind, pe
build fără Options API
GitHub Pages
· GitHub Pages
docs/ai-log.md, Toggl,
prezentarea orală
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 34 / 36

Curs 6 Săptămâna viitoare
Reactivitate (2)
v-model, v-bind, v-if, v-for
Login-ul primește v-model, parola se arată și se ascunde cu :type, erorile apar cu v-if, sarcinile
din Task List se afișează cu v-for
Momentul AI: agentul ca tutor de depanare: „de ce nu se actualizează pagina?”
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 35 / 36

Întrebări de verificare
Sunt întrebări-model: îți arată tipul de întrebări. La test pot apărea și altele, din
(pentru testul de vineri, 27 noiembrie)
aceeași materie.
1. Ce face fiecare: title.textContent = "Scor: " + score și <h1>Scor: {{ 2. Descrie în patru pași ce face Vue când se schimbă o dată afișată în
score }}</h1>? Care e imperativ și care declarativ? pagină. Ce e Virtual DOM?
3. Care sunt cele trei blocuri ale unui Single-File Component? 4. De ce rulăm create-vue cu yarn dlx, nu cu yarn add? Ce răspunzi, în
Recunoaște stilul export default { data() { return { count: 0 } } } ș i semestrul 1, la „Use TypeScript?”
rescrie-l cu <script setup>.
5. De ce nu rulăm create-vue în rădăcina repo-ului task-list? Ce s- 6. Pune în ordine App.vue, index.html, main.js și spune ce face
ar pierde? createApp(App).mount("#app").
7. La clic, message = "Gata" schimbă variabila (consola o arată), dar 8. În <script setup> scrii count.value++, iar în template
pagina afișează tot textul vechi. De ce? Rescrie cu ref(). @click="count++". De ce diferă?
9. Ce face @submit.prevent="login"? Ce se întâmplă fără .prevent? 10. Agentul îți dă o componentă cu data(), methods și this.email. Ce
stil e, de unde vine și ce se întâmplă cu ea după vue({ features: {
optionsAPI: false } })?
Tehnologii și aplicații web · Curs 5 · 19 noiembrie 2026 36 / 36