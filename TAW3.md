joi, 22 octombrie 2026 AI-2
Tehnologii și
aplicații web
Curs 3: Skill-urile proiectului tău
/write-spec
lect. univ. dr. Radu Balog-Crișan · Universitatea Emanuel din Oradea

Înainte să începem
Tema de la cursul 2: repo-ul proiectului tău, configurat pentru agent.
Cine are bin/check verde?
Ce prompt ai scris de mai multe ori de la laborator încoace?
Testul pe cursul 2 se amână pe săptămâna viitoare
Google Classroom: TWA 1, codul wpgeui7w
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 02 / 27

Unde am rămas
Cursul 2 · AI-1 Azi
„Cum îl înveți pe agent”
„I-ai explicat a treia oară
AGENTS.md skill-urile
același lucru → într-un skill”
ce e proiectul
cum se face un lucru care se
docs/
„Unde stă fiecare lucru” repetă, scris o dată în repo
cum funcționează
„Ce faci mereu la fel? →
docs/specs/
un skill”
ce construim
docs/ai-log.md
cum ai lucrat tu
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 03 / 27

Același prompt, a treia oară
La laboratorul 2 ai scris aceste prompturi pentru o singură funcționalitate, pagina de login:
„Scrie specificația pentru … în docs/specs/…, după modelu l „Construiește … după docs/specs/…. Arată-mi întâi planul.”
din docs/specs/TEMPLATE.md. Întreabă-mă ce nu e clar. Nu
scrie cod.”
„Scrie teste pentru fiecare linie din «Comportament» din „Scrie-mi o ciornă pentru intrarea din docs/ai-log.md … Nu o
docs/specs/…, cum scrie în docs/testing.md. Rulează-le. Nu scrie în fișier.”
modifica aplicația.”
Proiectul tău are zeci de funcționalități. Fiecare prompt îl vei scrie de zeci de ori, de fiecare dată puțin altfel
A treia oară când scrii același prompt, îl faci skill.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 04 / 27

Ce îi dai agentului: contextul și skill-urile
Tot ce îi dai agentului stă în fișiere din repo. Fiecare răspunde la altă întrebare și e citit în alt moment.
Ce îi dai La ce întrebare răspunde Unde stă Când îl citește agentul
Contextu l Ce e proiectul? Cum AGENTS.md AGENTS.md la fiecare cerere;
proiectului funcționează? docs/<subiect>.md docs/ când e nevoie
cursul 2
Skill-ul Cum se face un lucru .agents/skills/<nume>/SKILL.md când cererea se potrivește cu
care se repetă? descrierea lui, sau la /nume
azi · slide-urile
6–16
Primul rând îl ai din cursul 2. Azi adăugăm al doilea.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 05 / 27

Skill: o procedură scrisă o dată, în repo
Un folder în repo-ul proiectului, lângă AGENTS.md, cu un fișier
repo-ul proiectului
SKILL.md: sus, numele și descrierea; dedesubt, pașii
AGENTS.md
Agentul îl încarcă singur când cererea ta se potrivește cu descrierea. docs/
Sau îl pornești tu: /write-spec .agents/skills/
└─ write-spec/
Standard deschis (agentskills.io), pornit de Anthropic: același format
└─ SKILL.md
merge în Copilot, Claude Code, Codex, Cursor, Gemini CLI și altele
intră în git: îl are orice coleg și orice
unealtă care deschide repo-ul
Skill-ul stă în repo, cu proiectul. Îl scrii o dată și îl folosește orice agent care lucrează în repo.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 06 / 27

Cum se încarcă un skill: trei niveluri
1 Numele și descrierea mereu Cursul 2 · Ce primește modelul la
fiecare prompt
la fiecare cerere, pentru fiecare skill din repo. E
rândul 3 din „Ce primește modelul la fiecare
1 Instrucțiunile uneltei
prompt” (cursul 2)
2 AGENTS.md, întreg
3 Numele și descrierea fiecărui skill instalat
2 Corpul SKILL.md la potrivire
4 Documentele și skill-urile încărcate pentru
doar când cererea se potrivește cu descrierea, sau la /nume
taskul de acum
5 Promptul tău
3 Fișierele de lângă rar
doar când un pas le cere
Descrierea hotărăște dacă skill-u l Nu aduni skill-uri: fiecare descriere se Corpul poate fi mai lung decât
e folosit plătește la fiecare cerere AGENTS.md: nu pleacă la
fiecare cerere
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 07 / 27

Unde stă un skill
Calea: .agents/skills/<nume>/SKILL.md, la exact un nivel:
arborele repo-ului
locul comun, ca AGENTS.md. Îl citesc Copilot, Cursor, Codex,
.agents/skills/ Gemini CLI
write-spec/
Modelul nu contează: în Copilot alegi GPT, Claude sau Gemini.
SKILL.md ✓ găsit
Folderul îl citește unealta, nu modelul
curs/
name = numele folderului: litere mici, cifre, cratimă. Un nume
browser-tests/
greșit și skill-ul nu se încarcă, tot fără eroare
SKILL.md ✗ un nivel în plus
nu există, fără nicio eroare
Claude Code nu citește singur folderul. Ajunge la el prin
AGENTS.md, cu un rând la „Where to look”:
- .agents/skills/: procedures, one folder each; read the
description at the top of each SKILL.md and follow the
one that matches the task
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 08 / 27

Descrierea e declanșatorul
Trei părți: 1 ce face 2 „Use when …” 3 ce se strică dacă e sărit · la persoana a treia
Prea vag: description: Helps with specs.
Bun: description: Writes the spec for a new feature in docs/specs/ from docs/specs/TEMPLATE.md,
asking the open questions first. Use when the user wants a new feature or asks what a feature
should do. Code built without an approved spec drifts from what was asked.
Nu „I can help you with …”: descrierea ajunge în instrucțiunile modelului, nu e o reclamă pentru tine
O descriere vagă înseamnă un skill care nu se încarcă niciodată.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 09 / 27

Exemplu: skill-ul write-spec
.agents/skills/write-spec/SKILL.md 23 de rânduri
---
name: write-spec
description: Writes the spec for a new feature in docs/specs/ from docs/specs/TEMPLATE.md, asking the open
questions first. Use when the user wants a new feature or asks what a feature should do. Code built without an
approved spec drifts from what was asked.
---
# Writing a spec
**Write no code in this task.** The human approves the spec before
anything is built.
Copy this checklist into your reply and tick it as you go:
- [ ] 1. Read docs/specs/TEMPLATE.md, docs/decisions.md and
docs/state.md. A decision or a rejected proposal covers this
feature → say so and ask before going on.
- [ ] 2. Ask the questions the request leaves open (at most five).
Wait for the answers.
- [ ] 3. Write docs/specs/<feature>.md with the four sections.
- [ ] 4. Can every Behavior line be tried in the browser?
No → rewrite it (back to 3).
- [ ] 5. Does Out of scope name what an agent would add unasked?
No → add it (back to 3).
- [ ] 6. Show the spec and stop: "Approve it, or tell me what to change."
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 10 / 27

Cum scrii corpul unui skill
1
Începi cu ce nu are voie să meargă prost: ce e ireversibil, regula care ține pe tot taskul („Write no code in
this task”)
2
Doar ce agentul nu poate ști: ordinea, capcanele, fișierele proiectului tău; nu ce e o specificație
3
Listă de bifat, cu drum înapoi: fiecare verificare spune unde se întoarce („No → back to 3”). Un pas fără
verificare e sărit; o verificare fără drum înapoi e doar bifată
4
Scurt: sub 500 de rânduri; ce e lung (exemple, șabloane) stă în fișiere lângă SKILL.md, legate direct din el
5
O regulă care trebuie să țină de fiecare dată nu e o propoziție: e o unealtă lipsă sau un guard (AI-3)
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 11 / 27

Automat sau doar la comandă
Implicit disable-model-invocation: true
agentul îl încarcă singur, după descriere; doar tu îl pornești. Pentru skill-urile cu efecte: publică, trimite, face
tu îl pornești oricând cu /nume push. Agentul nu hotărăște singur că „e momentul”
.agents/skills/deploy-pages/SKILL.md îl faci azi, la laborator
---
name: deploy-pages
description: Publishes the app to GitHub Pages and checks the live page. Use only when the human asks to publish.
disable-model-invocation: true
---
Ce citește doar agentul se poate încărca singur. Ce schimbă ceva în afara repo-ului pornește doar la
comanda ta.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 12 / 27

Moment AI
Skill-urile altora: le citești înainte să le instalezi
Există colecții publice de skill-uri și agenți: github/awesome-copilot, skills.sh (npx skills add …)
1 2
Un skill e software: îi spune agentului ce comenzi să Citești SKILL.md și fiecare fișier de lângă el, înainte
ruleze și poate aduce scripturi să-l instalezi
3 4
Cele riscante: cele care descarcă ceva de pe internet Textul dintr-un skill străin poate cere agentului ce n-
sau trimit date undeva ai cere tu. Pentru agent, e instrucțiune
5
Un skill străin e ca o dependență: îl instalezi doar dacă îl înțelegi și scrii în docs/ai-log.md de
unde l-ai luat.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 13 / 27

Unde pui fiecare lucru
| Ai…                          | Unde      | Exemplu |
| ---------------------------- | --------- | ------- |
| un fapt despre tot proiectul | AGENTS.md |         |
„Plain files only: no framework”
o regulă, cum funcționează ceva
|     | docs/<subiect>.md | „One test per Behavior line” (testing.md) |
| --- | ----------------- | ----------------------------------------- |
ce trebuie să facă o funcționalitate docs/specs/<nume>.md login.md
o procedură făcută la fel de fiecare dată un skill write-spec
| o cerere de o singură dată | chat-ul | „fă butonul albastru” |
| -------------------------- | ------- | --------------------- |
Semnalul pentru un skill: același prompt a treia oară · o secțiune din docs/ care a devenit listă de pași
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 14 / 27

Skill-urile cursului
Azi, la laborator Mai târziu
write-spec specificația după TEMPLATE.md, cu întrebările întâi vue-component
la cursul despre componente
plan-feature planul înainte de cod; fără cod până îl aprobi
unit-tests teste unitare pentru funcțiile din js/ status-check
înainte de Status 1, pornit doar de tine
browser-tests teste funcționale cu Playwright, câte unul pe linie
din specificație
deploy-pages publică pe GitHub Pages; doar la /deploy-pages
ai-log-draft ciorna intrării din docs/ai-log.md, în chat
Pornesc din prompturi și pași pe care îi repeți deja. Unul nou apare abia după a treia repetare.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 15 / 27

Testul comportamental
Sesiune nouă, fără să pomenești skill-ul:
„Vreau să adaug «Am uitat parola» pe pagina de login.” trebuie să pornească write-spec
„Ce ar trebui să se întâmple după trei parole greșite?” write-spec
„De ce e roșu bin/check?” niciun skill
Nu s-a declanșat? Repari descrierea, nu agentul S-a declanșat unde nu trebuia? Descrierea e prea largă
Același prompt, cu skill și fără: diferența e ce aduce skill-ul. Nicio diferență? Nu-l păstra.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 16 / 27

la un curs viitor
Mai târziu: agenți personalizați și subagenți
Agentul personalizat Subagentul
același model, cu un rol al lui: instrucțiunile lui și doar un agent pe care îl cheamă alt agent: lucrează separat ș i
uneltele de care are nevoie întoarce doar rezultatul
exemple: reviewer, planner, browser tester de exemplu, reviewer-ul chemat după ce codul e gata
Skill-urile de azi le folosește orice agent, deci și pe cei pe care îi vei face atunci.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 17 / 27

Laborator
Laboratorul, pas cu pas
Lucrăm pe repo-ul de la laboratorul 2, cu pagina de login: are specificație, cod și teste. Tema o faci pe proiectul tău
1
Deschizi repo-ul de la laboratorul 2: git pull, apoi bin/check verde aici
2
Skill-ul write-spec, făcut de agent, și rândul din AGENTS.md slide-ul 19
3
Îl testezi într-o sesiune nouă slide-ul 20
4
Al doilea skill, browser-tests (teste funcționale) slide-ul 21
5
Același tipar: plan-feature, unit-tests, deploy-pages, ai-log-draft slide-ul 22
6
Commit, apoi intrarea din docs/ai-log.md slide-ul 23
Ce spune agentul pe slide-uri e un exemplu: la fiecare student va fi altfel.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 18 / 27

Laborator Pasul 2 din 6 · write-spec și rândul din AGENTS.md
Delegi: promptul pentru skill
tu Promptul agentul Scrie, tu citești
Prea vag: „fă-mi un skill pentru specificații” Exemplu: la fiecare student va fi altfel.
agentul „Am creat .agents/skills/write-spec/SKILL.md,
„Fă din promptul de mai jos fișierul .agents/skills/write-spec/SKILL.md.
23 de rânduri.”
Sus, între două linii ---, două câmpuri: name: write-spec (exact numele
folderului) și description: ce face, «Use when …» și ce se strică fără el, la
agentul „Am pus pașii și în docs/conventions.md, ca
persoana a treia. Dedesubt, în Markdown: primul rând «Write no code in
să-i găsească orice agent.”
this task.», apoi pașii, ca listă de bifat. Nu schimba alte fișiere.
Promptul: «Scrie specificația pentru … în docs/specs/…, după modelul din tu „Nu: procedura stă într-un singur loc. Scoate- i
docs/specs/TEMPLATE.md. Întreabă-mă ce nu e clar. Nu scrie cod.»” de acolo.”
Ce citești în diff: name e exact numele folderului descrierea are „Use when” primul rând e regula
nimic inventat: comenzi, fișiere care nu există
Apoi adaugi tu în AGENTS.md rândul de pe slide-ul 8. Fără el, Claude Code nu găsește skill-ul.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 19 / 27

Laborator Pasul 3 din 6 · Testul skill-ului exemplu: pagina de login
Sesiune nouă, fără să-l pomenești
tu Promptul de test agentul Pornește skill-ul
Exemplu: la fiecare student va fi altfel.
„Vreau să adaug «Am uitat parola» pe pagina
de login.” agentul „Folosesc write-spec. În docs/decisions.md scrie că pagina de login
nu are încă «Am uitat parola». Redeschidem decizia?”
apoi, tot în sesiune nouă:
tu „Da, o facem acum.”
„De ce e roșu bin/check?” agentul „1. Aplicația nu are server: linkul doar arată un mesaj sau trimite
un e-mail?
aici, niciun skill 2. Pagină nouă sau formular pe aceeași pagină?
3. Ce vede cineva care scrie un e-mail fără cont?”
S-a declanșat: a citit decisions.md și a întrebat înainte să scrie Nu s-a declanșat: scrie direct specificația sau codul → repar i
descrierea (slide-ul 9) și repeți, în sesiune nouă
ÎN REPO docs/specs/forgot-password.md, după ce îl aprobi; decizia veche se actualizează în docs/decisions.md.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 20 / 27

Laborator Pasul 4 din 6 · Al doilea skill
browser-tests: testele funcționale
tu Același prompt ca la pasul 2 Descrierea, de citit în diff
cu promptul de teste de la laboratorul 2: description: Writes and runs the Playwright tests
for a spec in docs/specs/, one test per Behavior
„Scrie teste pentru fiecare linie din «Comportament» din line, following docs/testing.md. Use when the user
docs/specs/…, cum scrie în docs/testing.md. Rulează-le. Nu asks to test a feature or to check that it works.
modifica aplicația. Spune-mi ce a trecut și ce a picat.” A test rewritten to pass hides a broken feature.
primul rând din corp:
«A failing test is reported, never rewritten
to pass.»
AGENTS.md rămâne cum e: rândul de la pasul 2 spune „one folder each”, deci și Claude Code găsește skill-ul nou
Apoi: bin/check tot verde · testul în sesiune nouă: „Verifică dacă pagina de login merge.” → browser-tests
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 21 / 27

Laborator Pasul 5 din 6 · Restul skill-urilor
Același tipar: încă patru skill-uri
Promptul de la pasul 2, cu alt prompt de pornire. În diff citești la fiecare: name = folderul, „Use when” în descriere, primul rând = regula.
| plan-feature | automat | unit-tests | automat |
| ------------ | ------- | ---------- | ------- |
Pornește când ceri o funcționalitate care are specificație Pornește când ceri teste unitare sau schimbi o funcție din js/
«Show the plan and stop: no code until the human  «Test the code as it is; never change it to make a
| approves it.» |     | test pass.»  |     |
| ------------- | --- | ------------ | --- |
| deploy-pages  |     | ai-log-draft |     |
doar /deploy-pages automat
Pornește doar când scrii tu /deploy-pages: disable-model- Pornește când termini un task sau ceri intrarea din jurnal
invocation: true
«Never write docs/ai-log.md: give the draft in
| «Commit, push to main, then open the live page and  |     | the chat.» |     |
| --------------------------------------------------- | --- | ---------- | --- |
check it.»
Testul, în sesiune nouă: câte un prompt pentru fiecare skill, plus „De ce e roșu bin/check?” (niciunul). „Publică pagina” nu trebuie să
pornească deploy-pages.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 22 / 27

Laborator Pasul 6 din 6 · Notezi exemplu: pagina de login
Commit și docs/ai-log.md
docs/ai-log.md scris de tine
Commit
„Add the lab skills: spec, plan, ## 2026-10-23: Skills for the login page
tests, deploy, AI log” - Generated by AI: six skills (write-spec, plan-feature, unit-tests,
browser-tests, deploy-pages, ai-log-draft), from my prompts, with
sau îl face deploy-pages, la /deploy-pages
Copilot.
- Written by me: all six descriptions, rewritten.
- Verified by me: new session, one prompt per skill: each started on
Intrarea din docs/ai-log.md
its own, deploy-pages only on /deploy-pages, nothing for the
bin/check question. Opened the live page on GitHub Pages.
din ciorna skill-ului ai-log-draft,
- Verified by tests: the new unit tests pass; bin/check green.
corectată și scrisă de tine
- Decided: deploy-pages runs only on my command; refused the agent's
copy of the steps in docs/conventions.md.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 23 / 27

Tema: skill-urile proiectului tău
Faci pentru proiectul tău ce am făcut la laborator cu pagina de login.
Skill-urile Verifici și notezi
1 4
write-spec, adaptat la proiectul tău Testul în sesiune nouă: prompturile care trebuie să
pornească fiecare skill și unul care nu
2
Încă unul, dintr-un prompt pe care l-ai scris de ce l
5
puțin trei ori În docs/ai-log.md: ce a generat AI-ul, ce ai scris tu,
ce ai verificat, ce ai decis
3
Rândul din AGENTS.md care trimite la
.agents/skills/; bin/check verde
Până joi, 29 octombrie · recomandat · la Status 1 contează ce e în repo
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 24 / 27

De făcut
La laborator și până joi, 29 octombrie
La laborator Până joi, 29 octombrie
mâine recomandat
skill-ul write-spec și rândul din AGENTS.md, tema: skill-urile proiectului tău (slide-
testate într-o sesiune nouă ul anterior)
browser-tests (teste funcționale)
plan-feature, unit-tests, deploy-pages, ai-log-
draft, testate
commit și intrarea din docs/ai-log.md
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 25 / 27

Săptămâna viitoare
Curs 4
Docker Compose, Yarn,
Vite și Tailwind
Proiectul tău primește mediul de lucru al cursului: Docker Compose, Yarn 4, Vite 8, Tailwind 4
Momentul AI: îi ceri agentului un compose.yaml și îl compari cu al cursului: ce a luat din date de
antrenare vechi
Vino cu repo-ul proiectului: skill-urile de azi le folosești de acum la fiecare funcționalitate
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 26 / 27

Întrebări de verificare
(pentru testul de vineri, 30 octombrie)
1. Ce este un skill și prin ce diferă de un prompt pe care î l 5. De ce descrierea este partea cea mai importantă a unu i
lipești de fiecare dată? skill? Ce trei părți are o descriere bună?
2. Când faci dintr-un prompt un skill? De ce nu scrii skill- 6. Unde trebuie să stea SKILL.md ca să fie găsit? Ce se
urile de la început? întâmplă dacă e cu un nivel mai adânc?
3. Ce primește agentul dintr-un skill la fiecare cerere și ce 7. Ai un fapt despre proiect, o regulă de testare și o
doar când e nevoie? procedură pe care o repeți la fiecare funcționalitate. Unde
scrii fiecare?
4. Ce face disable-model-invocation: true și pentru ce fe l
de skill îl folosești? 8. Într-o sesiune nouă, skill-ul nu s-a declanșat. Ce repari:
agentul, promptul sau descrierea? De ce?
Sunt întrebări-model: îți arată tipul de întrebări. La test pot apărea și altele, din aceeași materie.
Tehnologii și aplicații web · Curs 3 · 22 octombrie 2026 27 / 27