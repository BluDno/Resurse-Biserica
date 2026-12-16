joi, 3 decembrie 2026 localhost:5173
Tehnologii ș i
aplicații web
Curs 6: Directive, componente, Router
lect. univ. dr. Radu Balog-Crișan · Universitatea Emanuel din Oradea
<input v-model="email" />

Înainte să începem
La începutul cursului: testul pe cursul 5, 15 minute. Întrebările-model: slide-ul 36 al cursului 5
Vineri, 4 decembrie, la laborator: Task List primește tot ce vedem la acest curs: login-ul cu v-model,
sarcinile cu v-for, apoi componenta TaskItem și Router-ul
Joi, 10 decembrie: Status 1. Intră și componentele, și Vue Router: le vedem la acest curs (punctajul, slide-
ul 29)
Google Classroom: TWA 1, codul wpgeui7w
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 02 / 32

Unde am rămas
la laboratorul 5 · login-ul în Vue ce lipsește
src/App.vue Schimbi email din cod: câmpul de pe ecran rămâne
cum era
const email = ref("")
v-model
const message = ref("")
…
<form … @submit.prevent="login">
Parola nu se poate vedea, butonul Intră merge și cu
<input type="email" …
câmpul gol
@input="email = $event.target.value" />
v-bind, :
<p>Te conectezi ca: {{ email }}</p>
<input type="password" … />
<button …>Intră</button>
Nicio eroare când adresa sau parola e greșită
<p>{{ message }}</p>
</form> v-if
Task List n-are încă sarcini
v-for
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 03 / 32

Directive: atributele care încep cu v-
O directivă e un atribut din template. Valoarea ei nu e text, ci o expresie JavaScript: o variabilă, un calcul, o comparație
| directiva | pe scurt | ce se vede pe ecran |
| --------- | -------- | ------------------- |
v-on:click @click rulează o funcție la clic, la tastare, la trimitere (cursul 5)
| v-bind:type | :type | un atribut își ia valoarea din date |
| ----------- | ----- | ----------------------------------- |
v-model — câmpul arată variabila, iar ce scrii ajunge în variabilă
| v-if · v-else | —   | un element apare sau dispare din pagină |
| ------------- | --- | --------------------------------------- |
v-for — un element se repetă pentru fiecare valoare dintr-un tablou
Le-ai văzut deja pe @click și @submit.prevent: la acest curs vin celelalte patru
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 04 / 32

v-bind, pe scurt : atributul ia valoarea din date
{{ }} merge doar în textul dintre etichete. Pentru un atribut (href, src, type, disabled) pui : în fața lui
src/App.vue
const link = ref("https://emanuel.ro/")
<a href="link">Site</a>
<a href="{{ link }}">Site</a>
<a :href="link">Site</a>
pe ecran, la clic pe Site
href="link" duce la localhost:5173/link: valoarea e chiar textul „link”
href="{{ link }}" duce la adresa {{ link }}, scrisă literă cu literă: în atribut, acoladele nu se înlocuiesc
:href="link" duce la https://emanuel.ro/: valoarea e variabila link
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 05 / 32

Login-ul: parola se arată și se ascunde
pe ecran
src/App.vue
showPassword: false
const showPassword = ref(false)
•••••••• ochi
<input :type="showPassword ? 'text' : 'password'" … />
<button type="button"
@click="showPassword = !showPassword"> după un clic pe ochi: true
<i class="bi"
parola123 ochi tăiat
:class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
</button>
Încă un clic: din nou puncte. Valoarea din câmp
nu se schimbă, doar felul în care se vede
condiție ? a : b alege între două valori: aici, tipul câmpului și iconița
:class lângă class: clasa fixă bi rămâne, Vue adaugă clasa aleasă
type="button": fără el, butonul din formular trimite formularul ș i
pornește login
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 06 / 32

Butonul Intră: nu merge cu e-mailul gol
src/App.vue
<button class="w-full rounded bg-blue-700 py-2 text-white"
:disabled="email === ''"
:class="{ 'opacity-50': email === '' }">Intră</button>
pe ecran :disabled e un atribut boolean: Vue îl pune când expresia e
adevărată și îl scoate când e falsă
câmpul E-mail e gol
:class cu obiect: cheia e clasa, valoarea spune dacă se pune.
Intră
Clasele din class rămân
estompat; la clic, nimic
Clasa Tailwind se scrie întreagă ('opacity-50'): Tailwind caută
clasele ca text în fișiere, nu rulează codul
după ce scrii ana@exemplu.ro
Intră
plin; la clic, pornește login
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 07 / 32

v-model: câmpul și variabila, în ambele sensuri
La laboratorul 5, datele mergeau într-un singur sens: din câmp în variabilă. Cu v-model merg în ambele
| în script | date → câmp: :value | pe ecran       |
| --------- | ------------------- | -------------- |
| email     | câmp → date: @input | ana@exemplu.ro |
src/App.vue
<input v-model="email" />
<!-- e același lucru cu: -->
<input :value="email" @input="email = $event.target.value" />
Schimbi variabila din cod: se schimbă și câmpul. Scrii în câmp: se schimbă și variabila
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 08 / 32

Login-ul cu v-model: parola se golește din cod
pe ecran
src/App.vue
scrii, apoi apeși Intră
const email = ref("")
const password = ref("") ␣␣ana@exemplu.ro␣
••••••••
const login = function () {
message.value = "Te conectezi ca " + email.value
password.value = ""
după login()
}
Te conectezi ca ana@exemplu.ro
<form … @submit.prevent="login"> Parola
<input v-model.trim="email" type="email" … />
câmpul Parolă e gol: placeholder-ul se vede din nou
<input v-model="password"
:type="showPassword ? 'text' : 'password'" … />
.trim scoate spațiile de la început și de la sfârșit
…
</form>
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 09 / 32

v-model pe alte câmpuri
Același v-model pe orice câmp. Diferă doar ce ajunge în variabilă
| checkbox                | listă (select)              | câmp de text |
| ----------------------- | --------------------------- | ------------ |
| <input type="checkbox"  | <select v-model="priority"> | <input       |
v-model="remember" />   <option>mică</option> … v-model="hours" />
pe ecran → în variabilă pe ecran → în variabilă pe ecran → în variabilă
| ☑ Ține-mă minte → true | alegi „mare” → "mare" | scrii 20 → "20" |
| ---------------------- | --------------------- | --------------- |
☐ Ține-mă minte → false textul opțiunii alese mereu text, chiar dacă scrii cifre
<input v-model="hours" /> {{ hours + 1 }} <input v-model.number="hours" /> {{ hours + 1 }}
Greșit: scrii 20 → apare 201, adică "20" + 1 Corect: scrii 20 → apare 21: .number face număr
La type="number" nu-ți trebuie .number: Vue face singur conversia
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 10 / 32

v-if: eroarea apare doar când e cazul
pe ecran, la clic pe Intră
src/App.vue
ana · parola123
const error = ref("")
Adresa nu pare un e-mail.
const login = function () {
if (!email.value.includes("@")) { ana@exemplu.ro · parola
error.value = "Adresa nu pare un e-mail." Parola are cel puțin 8 caractere.
} else if (password.value.length < 8) {
error.value = "Parola are cel puțin 8 caractere."
ana@exemplu.ro · parola123
} else {
niciun mesaj: paragraful nu e în pagină
error.value = ""
} Șirul gol "" e fals: v-if scoate paragraful
password.value = ""
novalidate: fără el, la type="email" browseru l
}
oprește formularul cu mesajul lui, iar login nu
mai rulează
<form novalidate … @submit.prevent="login">
…
<p v-if="error" class="text-sm text-red-600">{{ error }}</p>
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 11 / 32

v-if și v-else: două ecrane
pe ecran
src/App.vue
loggedIn: false
const loggedIn = ref(false)
Task List: e-mail, parolă, Intră
const login = function () {
… clic pe Intră, cu datele bune
} else {
error.value = ""
loggedIn: true
loggedIn.value = true
Sarcinile mele: lista, fără login
}
}
v-else stă imediat după elementul cu v-if; între
ele, nimic
<form v-if="!loggedIn" … >
… login-u l Între ele mai poate sta v-else-if, cu altă condiție
</form>
Deocamdată fără Router; cu rute, la slide-urile 22–24
<section v-else>
<h1>Sarcinile mele</h1>
… slide-urile 14–16
</section>
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 12 / 32

v-if sau v-show?
Pe ecran arată la fel. Diferența se vede în F12 › Elements, când condiția e falsă
<p v-if="open">Meniu</p> <p v-show="open">Meniu</p>
F12 › Elements, open: false F12 › Elements, open: false
Elements Elements
<!--v-if--> <p style="display: none;">Meniu</p>
Elementul nu există. La true, Vue îl creează; la false, îl șterge Elementul e acolo, ascuns din CSS. Vue schimbă doar display
v-show: ce se ascunde și se arată des (un meniu, un v-if: ce se schimbă rar sau nici nu trebuie creat
panou). Fără v-else (ecranele, erorile)
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 13 / 32

v-for: un element pentru fiecare sarcină
Sarcinile sunt un tablou de obiecte, ținut într-un ref. v-for repetă elementul pe care stă, câte unul pentru fiecare obiect
pe ecran
src/App.vue
• Instalează Docker
const tasks = ref([
{ id: 1, title: "Instalează Docker", done: true }, • Fă Task List în Vue
{ id: 2, title: "Fă Task List în Vue", done: false },
• Pregătește Status 1
{ id: 3, title: "Pregătește Status 1", done: false },
])
task e obiectul de la pasul curent; există doar în
<li> și în ce e în el
<ul>
<li v-for="task of tasks" :key="task.id"> :key dă fiecărui rând un nume stabil: slide-ul 17
{{ task.title }}
</li>
</ul>
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 14 / 32

Sarcinile mele: adaugi o sarcină
pe ecran
src/App.vue
scrii, apoi Adaugă
const newTitle = ref("")
let nextId = 4 Scrie fișa
const addTask = function () {
după addTask()
if (newTitle.value === "") {
return • Instalează Docker
} • Fă Task List în Vue
tasks.value.push({ id: nextId, title: newTitle.value, done: false }) • Pregătește Status 1
nextId = nextId + 1 • Scrie fișa
newTitle.value = ""
câmpul se golește, gata de următoarea
}
push schimbă tabloul din ref: pe ecran apare un
<form @submit.prevent="addTask"> singur <li> nou
<input v-model.trim="newTitle" placeholder="Sarcină nouă" />
<button>Adaugă</button>
</form>
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 15 / 32

Sarcinile mele: bifezi, ștergi, numeri
src/App.vue
const removeTask = function (id) {
tasks.value = tasks.value.filter(task => task.id !== id)
}
<p v-if="tasks.length === 0">Nu ai nicio sarcină.</p>
<ul v-else>
<li v-for="task of tasks" :key="task.id">
<input v-model="task.done" type="checkbox" />
<span :class="{ 'text-slate-400 line-through': task.done }">{{ task.title }}</span>
<button @click="removeTask(task.id)"><i class="bi bi-trash"></i></button>
</li>
</ul>
<p>Făcute: {{ tasks.filter(task => task.done).length }} din {{ tasks.length }}</p>
bifezi a doua ștergi toate patru
Fă Task List în Vue, tăiată · Făcute: 2 din 4 Nu ai nicio sarcină.
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 16 / 32

:key: de ce id, nu poziția
Când lista se schimbă, Vue refolosește rândurile din pagină. După :key știe care rând e al cărei sarcini
<p v-for="(task, index) of tasks" :key="…">{{ task.title }} <input /></p>
| înainte                | după, cu :key="index" | după, cu :key="task.id" |
| ---------------------- | --------------------- | ----------------------- |
| Instalează Docker notă | Sarcina 3 notă        | Sarcina 3               |
Fă Task List în Vue   Instalează Docker   Instalează Docker notă
|     | Fă Task List în Vue   | Fă Task List în Vue   |
| --- | --------------------- | --------------------- |
Scrii „notă” lângă Docker, apoi adaug i
„Sarcina 3” la început →
|     | Greșit: nota a sărit pe primul rând | Corect: nota a rămas lângă Docker |
| --- | ----------------------------------- | --------------------------------- |
Cu index, rândul 0 își păstrează câmpul și primește alt titlu. Cheia bună e id-ul: unic și același pentru aceeași sarcină
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 17 / 32

Evenimente: argumente și modificatori
Fără paranteze, Vue apelează funcția cu evenimentul. Cu paranteze, funcția primește exact ce scrii tu
src/App.vue, în script
function removeTask(id) { tasks.value = tasks.value.filter((t) => t.id !== id) }
<button @click="removeTask"> id = clicul, nu sarcina. Greșit: nu se șterge nimic
<button @click="removeTask(task.id)"> id = id-ul sarcinii de pe rând. Corect
<button @click="removeTask(task.id, $event)"> îți trebuie și clicul? Îl dai tu, cu $event
modificatori: un cuvânt după punct, la eveniment
<input v-model="newTitle" <li @click="open(task)"> …
@keyup.esc="newTitle = ''" /> <button @click.stop="removeTask(task.id)">
la tasta Esc, câmpul se golește clicul pe coș nu mai ajunge și la rând
Îl știi de la cursul 5: .prevent la @submit. Alte taste: .enter, .space, .up, .down
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 18 / 32

Componente: un bloc, un fișier .vue
Un bloc care se repetă pe ecran devine o componentă: un fișier .vue cu script și template proprii
pe ecran: Sarcinile mele în fișiere
Sarcinile mele src/views/TasksView.vue
ecranul: titlul, formularul, lista
Sarcină nouă Adaugă
☑ Instalează Docker TaskItem
src/components/TaskItem.vue
☐ Fă Task List în Vue TaskItem un rând: căsuța, titlul, coșul
☐ Pregătește Status 1 TaskItem TasksView îl folosește de 3 ori, cu v-for
Numele: din două cuvinte, cu majusculă: TaskItem, nu Item
import TaskItem from "../components/TaskItem.vue" // în <script setup>, importul e de ajuns
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 19 / 32

props: datele merg în jos
Părintele dă datele printr-un atribut, copilul le afișează. Copilul nu schimbă un prop
| părintele |     | copilul |     |
| --------- | --- | ------- | --- |
TasksView.vue TaskItem.vue
| <ul>                      |      | <script setup>                 |     |
| ------------------------- | ---- | ------------------------------ | --- |
|   <TaskItem               |      | defineProps({ task: Object })  |     |
|     v-for="task of tasks" | task | </script>                      |     |
    :key="task.id"
| :task="task"  |     | <template>                                       |     |
| ------------- | --- | ------------------------------------------------ | --- |
| />            |     |   <li>                                           |     |
| </ul>         |     |     <input type="checkbox" :checked="task.done"  | />  |
    <span>{{ task.title }}</span>
    <button><i class="bi bi-trash"></i></button>
  </li>
</template>
:task="task": fiecare TaskItem primește sarcina lui :checked, nu v-model: v-model ar schimba prop-ul din copil
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 20 / 32

emits: copilul anunță, părintele schimbă
Copilul trimite un eveniment cu un nume și o valoare. Părintele îl ascultă cu @, ca pe un clic
copilul părintele
TaskItem.vue TasksView.vue
const emit = defineEmits(["toggle", "remove"]) const toggleTask = function (id) {
const task = tasks.value.find(t => t.id === id)
<input type="checkbox" :checked="task.done" task.done = !task.done
@change="emit('toggle', task.id)" /> }
…
<button @click="emit('remove', task.id)"> <TaskItem … @toggle="toggleTask" @remove="removeTask" />
pe ecran: clic pe coșul sarcinii 2
emit('remove', 2) removeTask(2) lista, fără sarcina 2
Fără paranteze, removeTask primește ce trimite emit: id-ul. La un clic pe un buton (slide-ul 18) primea evenimentul din browser
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 21 / 32

Vue Router: fiecare ecran, cu adresa lui
O rută = o adresă + componenta afișată la ea. Cu v-if (slide-ul 12), adresa rămâne aceeași pe toate ecranele
| cu v-if cu Vue Router |                   |         |
| --------------------- | ----------------- | ------- |
| localhost:5173/       | localhost:5173/#/ | → login |
login și sarcini, la aceeași adresă
|     | localhost:5173/#/tasks | → sarcini |
| --- | ---------------------- | --------- |
Back te scoate din aplicație
Back te duce la ecranul de dinainte
reîncărcarea te duce înapoi la login reîncărcarea te lasă pe același ecran
nu poți trimite cuiva link spre un ecran
fiecare ecran are link-ul lui
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 22 / 32

Vue Router: instalare și rute
src/router.js în container
import { createRouter, createWebHashHistory } from "vue-router" /app $ yarn add vue-router
import LoginView from "./views/LoginView.vue" "vue-router": "^5.6.0"
import TasksView from "./views/TasksView.vue"
src/main.js
const router = createRouter({
history: createWebHashHistory(),
import router from "./router.js"
routes: [
{ path: "/", component: LoginView },
createApp(App).use(router).mount("#app")
{ path: "/tasks", component: TasksView },
],
ecranele în src/views/, blocurile în src/components/
})
export default router
createWebHashHistory: adresele au #, deci merg pe GitHub Pages fără nicio setare. Fără #, la reîncărcare pe /tasks, Pages
răspunde cu 404
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 23 / 32

Navigarea: RouterView, RouterLink, push
App.vue
aici apare ecranul rutei curente; App.vue rămâne
<main class="mx-auto max-w-md p-6">
doar cadrul
<RouterView />
</main>
TasksView.vue
un link spre altă rută; în pagină devine <a href="#/">
<RouterLink to="/">Ieși</RouterLink>
LoginView.vue
import { useRouter } from "vue-router"
const router = useRouter()
din cod: după login, mergi la sarcini. loggedIn nu
…
mai trebuie
} else {
error.value = ""
router.push("/tasks")
}
Ieși și revii: lista are iar 3 sarcini (datele stau în TasksView) /#/tasks se deschide și fără login: protecția rutelor vine mai târziu
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 24 / 32


MOMENT AI
Lista nu se schimbă la Adaugă
cod cu o greșeală pusă intenționat; o găsiți împreună ce se vede, pas cu pas
1
src/App.vue Scrii „Scrie fișa” și apeși Adaugă de două ori
pe ecran: tot două sarcini
import { ref } from "vue"
2
Te uiți în consolă (F12)
const tasks = [ scrie 3, apoi 4: tabloul crește
{ id: 1, title: "Instalează Docker", done: true },
3
{ id: 2, title: "Fă Task List în Vue", done: false }, Mai scrii o literă în câmp
] apar dintr-odată ambele sarcini noi
const newTitle = ref("")
let nextId = 3
Tabloul crește, lista nu. Care linie e
greșită și de ce?
const addTask = function () {
tasks.push({ id: nextId, title: newTitle.value, done: false })
nextId = nextId + 1
console.log(tasks.length)
}
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 25 / 32


MOMENT AI agentul ca tutor
Întâi explicația, apoi repari tu
„În src/App.vue, la clic pe Adaugă, sarcina nu apare în listă, deși console.log arată că tabloul crește. Când mai scriu o literă în
tu
câmp, apare dintr-odată. Explică-mi de ce și arată-mi linia. Nu modifica fișierul și nu-mi da codul corectat.”
agentul un răspuns posibil, prescurtat; e un exemplu apoi tu
1
repari: ref([…]) și tasks.value.push
răspuns
2
verifici pe ecran: sarcina apare la clic
Linia 3: tasks e un tablou obișnuit, nu un ref. Vue nu află când îi faci push, dec i
3
nu redesenează lista. Când scrii în câmp, se schimbă newTitle, care e ref: Vue scrii în docs/ai-log.md ce a explicat agentul și ce a i
redesenează componenta și citește din nou tabloul, care între timp a crescut. verificat tu
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 26 / 32


MOMENT AI
Trei cauze de recunoscut singur
Când pagina nu arată ce te aștepți, întâi verifici acestea. Pe celelalte le întrebi pe agent
1 · .value uitat în script 2 · date fără ref 3 · :key lipsă sau indicele
if (password.length < 8) { const tasks = [ … ] :key="index"
Un ref n-are length: condiția e mereu Variabila se schimbă, pagina nu. Apare Ce ai scris într-un câmp rămâne pe alt
falsă. Orice parolă trece, fără niciun abia când se schimbă altceva (slide- rând după o adăugare la început (slide-
mesaj în consolă ul 25) ul 17)
La laborator: primești o componentă cu o greșeală pusă intenționat. O găsești cu agentul ca tutor și o explici tu
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 27 / 32

Tema: ecranele tale, reactive, cu rute
Până joi, 10 decembrie, în repo-ul proiectului tău. E chiar partea de Vue din Status 1:
1
Un formular cu v-model, cu cel puțin o eroare afișată cu v-if
2
O listă afișată cu v-for dintr-un tablou de obiecte ținut în ref, cu :key pe id; adaugi și ștergi din ea
3
Cel puțin 3 ecrane din machetă, fiecare cu ruta lui în Vue Router, în src/views/
4
Blocurile care se repetă, ca și componente în src/components/, cu props și emits
5
O greșeală găsită cu agentul ca tutor, cu intrarea din docs/ai-log.md; publicat pe GitHub Pages, cu git push
Pe Task List: ce n-ai terminat la laborator.
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 28 / 32

Status 1, joi 10 decembrie: punctajul
Față de cursul 5: ecranele cu Vue Router; componentele, cu props și emits, la 2 puncte
criteriul puncte
Machetele în Excalidraw: toate ecranele 1
Repo-ul pentru agent: AGENTS.md, docs/, un skill propriu, bin/check 1
Docker și GitHub Pages 1
Ecranele în Vue 3 și Tailwind: cel puțin 3, la 375 și 1280 px, fiecare cu ruta lui 2
Reactivitatea: v-model, v-for din ref, v-if, evenimente 1,5
Componentele: cel puțin 5 proprii, din blocurile care se repetă, cu props și emits 2
Toggl, docs/ai-log.md, commit-urile 1,5
Prezentarea orală, 10 minute, rămâne condiția notei: ce nu poți explica nu se punctează
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 29 / 32


DE FĂCUT
Până vineri și până la Status 1
Până vineri, 4 decembrie La laboratorul de vineri Joi, 10 decembrie: Status 1
Task List din laboratorul 5 e în login-ul cu v-model, machetele: toate ecranele
repo: login-ul în App.vue, cu ref parola, erorile
repo-ul cu agentul, un
Docker Desktop pornește ecranul cu sarcinile, cu v-for skill propriu
greșeala găsită cu agentu l 3 ecrane în Vue + Tailwind, cu
ca tutor rute, pe GitHub Pages
TaskItem și cele două rute 5 componente, cu props și emits
commit · docs/ai-log.md docs/ai-log.md, Toggl,
prezentarea orală
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 30 / 32

Joi, 10 decembrie Săptămâna viitoare
Status 1
Prezentările, 10 minute de fiecare, în ora de curs; continuă vineri, 11 decembrie, la laborator
Ce arăți (punctajul e pe slide-ul 29):
· machetele în Excalidraw, toate ecranele · repo-ul pentru agent: AGENTS.md, docs/,
skill, bin/check
· aplicația în Docker și pe GitHub Pages · Toggl, docs/ai-log.md, commit-urile
· cel puțin 3 ecrane în Vue 3 și Tailwind · la 375 și 1280 px, fiecare cu ruta lui
· v-model, v-for din ref, evenimente · 5 componente, cu props și emits
După Status 1: computed și watch, apoi Pinia: datele păstrate între ecrane
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 31 / 32

Întrebări de verificare
Sunt întrebări-model: îți arată tipul de întrebări. La test pot apărea și altele, din
(pentru testul pe cursul 6)
aceeași materie.
1. Unde duce fiecare link, dacă link e ref("https://emanuel.ro/"): <a 2. Scrie fără v-model echivalentul pentru <input v-model="email" />.
href="link">, <a href="{{ link }}">, <a :href="link">? Ce direcție face fiecare parte?
3. TaskItem primește task prin props. De ce trimite emit('toggle', 4. Scrii 20 în <input v-model="hours" />. Ce afișează {{ hours + 1 }}?
task.id) în loc să schimbe singur task.done? Cum repari?
5. Când e în pagină <p v-if="error">{{ error }}</p>? De ce un șir go l 6. Ce vezi în F12 › Elements când condiția e falsă, la v-if și la v-show?
îl scoate? Un exemplu pentru fiecare.
7. Ce face router.push("/tasks") și ce vezi în bara de adrese? De ce 8. De ce :key="task.id" și nu :key="index"? Ce se vede greșit
createWebHashHistory pe GitHub Pages? pe ecran?
9. Ce primește removeTask la @click="removeTask" și ce la 10. La Adaugă, consola arată că tabloul crește, dar lista de pe ecran nu
@click="removeTask(task.id)"? se schimbă. Care e cauza și cum o repari? Cum întrebi agentul ca
să-ți explice, nu să repare?
Tehnologii și aplicații web · Curs 6 · 3 decembrie 2026 32 / 32