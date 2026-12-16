joi, 8 octombrie 2026 AI-1
Tehnologii și
aplicații web
Curs 2: De la developer la builder
lect. univ. dr. Radu Balog-Crișan · Universitatea Emanuel din Oradea

Înainte să începem
Tema proiectului: aleasă până azi. Mâine, la laborator, fiecare își prezintă tema oral.
Prezentarea se notează în Classroom și contează ca primul test
GitHub Student Developer Pack: aprobat? Dacă nu, folosim azi Copilot Free sau
alt provider
Google Classroom: TWA 1, codul wpgeui7w
Mâine, la 12:00: testul scris pe cursul 1
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 02 / 49

Cursurile de AI din acest an
Întâi învățăm să lucrăm cu agenți, apoi construim tot ce urmează cu ei
| Semestrul 1 |      |      | Semestrul 2 |      |      |      |      |
| ----------- | ---- | ---- | ----------- | ---- | ---- | ---- | ---- |
| AI-1        | AI-2 | AI-3 | AI-4        | AI-5 | AI-6 | AI-7 | AI-8 |
De la  Agentul tău ș i Guards MCP: agentu l Context,  Orchestrare Evaluare ș i Modele
developer la  skill-urile lui AI accesează  memorie,  observabilitate specializate
5 noiembrie
| builder |     |     | API-ul tău | RAG |     |     |     |
| ------- | --- | --- | ---------- | --- | --- | --- | --- |
15 octombrie
azi
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 03 / 49

Încotro pare că se îndreaptă profesia voastră (noastră)?
„We’re going to start to see the title of ‘software „We are paid to build products that solve customer
engineer’ go away.” problems using code.”
Boris Cherny (Claude Code) · SF Standard, mar. 2026 Michael Werle · Indeed Engineering Blog, mar. 2026
sfstandard.com/2026/03/05/engineer-2025-ai-land… engineering.indeedblog.com/blog/2026/03/…
„…you are not writing the code directly 99% of the „The shift is not from engineers to autonomous AI.
time, you are orchestrating agents who do and It is from engineers doing every task themselves to
acting as oversight” engineers orchestrating, reviewing, and governing
AI agents.”
Andrej Karpathy, „agentic engineering” · The New Stack,
feb. 2026 Lalit Wadhwa (CTO, Encora) · CIO, feb. 2026
thenewstack.io/vibe-coding-is-passe cio.com/article/4134741
„The people who are just waiting to get the spec … „…leading teams are converging on a simple
they’re going to have trouble.” operating model: delegate, review and own.”
Sal Khan (Khan Academy) · SF Standard, mar. 2026 Lalit Wadhwa (CTO, Encora) · CIO, feb. 2026
sfstandard.com/2026/03/05/engineer-2025-ai-land… cio.com/article/4134741
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 04 / 49

Builder: șeful de șantier
„I didn’t stop being a developer.
I stopped being a bricklayer.
I became what I got into this field to be in the first place. Someone who builds things.”
Collin Riley, „Software Builder” · Medium, 25 feb. 2026
medium.com/@c3riley/software-builder-the-shift-from-coder-to-software-general-contractor-0ad7426648f1
agentul Zidarul (bricklayer) tu Șeful de șantier (builder)
Pune fiecare cărămidă cu mâna lui: scrie fiecare Decide ce se construiește, împarte munca, verifică
linie de cod. Partea asta o preia, de cele mai multe fiecare livrare și răspunde de rezultat. Partea asta
ori, agentul. rămâne a ta.
„Someone who builds things”: scopul a fost mereu să construiești; codul era doar mijlocul.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 05 / 49

Delegi, verifici, decizi
| agentul | tu       | tu     |
| ------- | -------- | ------ |
| Delegi  | Verifici | Decizi |
agentului: prima variantă  tu: citești diff-ul, rulezi,  tu: arhitectura,
de cod, schelet, teste,  testezi, compari cu  compromisurile, ce intră în
| documentație | specificația | proiect și ce nu |
| ------------ | ------------ | ---------------- |
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 06 / 49

Delegi Verifici Decizi
Delegi: agentul face prima variantă
Îi dai agentului un task cu scop și constrângeri. El face prima variantă.
Ce merge delegat Ca să poți delega
un task sau o funcționalitate întreagă, taskul e clar delimitat și ai scris când se
după specificație consideră gata
schelet și cod repetitiv: componente, rute, CRUD ai scris ce vrei: scop, constrângeri, specificație
teste, documentație, mesaje de commit rezultatul se poate verifica și anula
căutare în repo: „unde se face X?”
„AI agents handle first-pass execution, scaffolding, implementation, testing and documentation.” Lalit Wadhwa, CIO, feb. 2026
· cio.com/article/4134741
Delegi munca, nu răspunderea.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 07 / 49

Delegi Verifici Decizi
Verifici: nu accepți nimic necitit
„Gata” e o afirmație a agentului. Devine fapt abia după ce ai verificat tu.
Cum verifici Semne că n-ai verificat
1 citești diff-ul: ce a atins, ce a șters, ce a adăugat accepți un diff pe care nu-l poți explica
2 rulezi aplicația și te uiți la rezultat spui „merge” fără să fi rulat
3 testele le poate rula și agentul; tu citești rezultatul diff-ul e prea mare ca să-l citești: cere un task
mai mic
4 compari cu specificația, comportament
cu comportament
„Engineers review outputs for correctness, risk and alignment.” Lalit Wadhwa, CIO, feb. 2026 · cio.com/article/4134741
Dacă nu poți explica o modificare, nu o accepți.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 08 / 49

Delegi Verifici Decizi
Decizi: răspunderea rămâne a ta
Agentul propune, tu alegi. Deciziile cu urmări nu se deleagă.
Ce decizi tu Cum rămâne decizia a ta
arhitectura: cum se leagă părțile, ce tehnologi i ceri întâi planul, nu direct codul
folosești
poți refuza o propunere; notezi de ce
compromisurile: ce alegi când nu le poți avea pe
scrii decizia în repo, cu data și motivul
amândouă: gata repede sau ușor de extins
ce intră în proiect și ce nu: funcționalități,
dependențe
când e gata: destul de bun ca să fie livrat
„Ownership of architecture, trade-offs and outcomes remains human.” Lalit Wadhwa, CIO, feb. 2026 · cio.com/article/4134741
De cod răspunzi tu, nu agentul: „așa a scris AI-ul” nu e o explicație.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 09 / 49

La laborator: un exemplu complet
Luăm un task real, pagina de login, și trecem prin toate cele trei zone.
| agentul | tu       | tu     |
| ------- | -------- | ------ |
| Delegi  | Verifici | Decizi |
îi dăm specificația pagini i citim diff-ul, fișier cu fișier ce păstrăm, ce cerem refăcut,
| de login |     | ce refuzăm |
| -------- | --- | ---------- |
rulăm aplicația și încercăm
cerem întâi planul, apoi codul fiecare comportament din  scriem decizia în repo,
|     | specificație | cu motivul |
| --- | ------------ | ---------- |
La sfârșit rămâne diff-ul comentat: ce a propus agentul, ce am schimbat, ce am verificat.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 10 / 49

Moment AI
Declarația AI: ce aștept la proiect
1 Ce a generat AI-ul: pe funcționalități, nu pe linii; ce i-ai cerut și ce provider ai folosit (Copilot, Claude…)
Exemplu: „Pagina de login am generat-o cu Copilot, după specificația din docs/specs/login.md.”
Prea vag: „Am folosit AI la proiect.” (la ce anume? cu ce provider?)
2 Ce ai scris tu: ce ai scris sau ai rescris de mână, și de ce
Exemplu: „Mesajele de eroare le-am scris eu; pe ale agentului nu le-ar fi înțeles un utilizator.”
Prea vag: „Restul l-am scris eu.” (care rest? de ce de mână?)
3 Ce ai verificat: cum, concret (diff citit, aplicație rulată, teste) și ce ai găsit greșit
Exemplu: „Am rulat aplicația: cu un câmp gol, butonul «Conectare» rămânea activ. Am cerut corectarea.”
Prea vag: „Am verificat tot și merge.” (cum ai verificat? ce ai găsit?)
4 Ce ai decis: alegerile tale, cu motivul, și propunerile agentului pe care le-ai refuzat
Exemplu: „Am refuzat linkul «Am uitat parola» propus de agent: specificația îl lasă pentru mai târziu.”
Prea vag: „Am lăsat cum a propus agentul, că mergea.” (ce a propus? de ce e alegerea bună?)
Toate patru se trec în docs/ai-log.md pe parcurs · Prima predare: Status 1, joi, 3 decembrie 2026
La prezentare, orice linie din proiect poate fi chestionată.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 11 / 49

Ce poate merge prost

Mult cod, puțină verificare: se livrează decizii pe care nu le-a citit nimeni

Taskurile simple (CRUD, schelet, documentație) le face deja AI-ul; valoarea ta este
judecata, nu tastarea

„Gata” este o afirmație până rulează verificarea și până ai citit rezultatul
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 12 / 49

Asistent, automatizare, agent
Două întrebări le deosebesc: acționează? cine alege pașii?
| Asistent | Automatizare | Agent |
| -------- | ------------ | ----- |
Răspunde, dar nu acționează. Acționează, pe un drum fix  Acționează și își alege
|     | (workflow). | singur pașii. |
| --- | ----------- | ------------- |
Pașii: îi faci tu, cu răspunsul lui
|     | Pașii: ficși, stabiliți de tine dinainte | Pașii: aleși de el, la rulare |
| --- | ---------------------------------------- | ----------------------------- |
Exemplu: întrebi în chat cum se face o
pagină de login; codul îl copiezi tu ș i Exemplu: un script care rulează  Exemplu: îi ceri pagina de login;
aplici în aplicație manual
|     | testele la fiecare commit | citește repo-ul, scrie codul,  |
| --- | ------------------------- | ------------------------------ |
rulează testele
Cu un pas de AI în ea, rămâne tot
automatizare.
O automatizare greșită dă eroare. Un agent greșit dă ceva plauzibil: de aceea verifici.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 13 / 49

Motor și cunoștințe
Motorul
Cunoștințele
modelul de limbaj. Îl folosești, nu
îl modifici
ce îi dai tu: instrucțiunile, documentația, codul,
Ce face: primește text și scrie
continuarea, cuvânt cu cuvânt regulile, specificatiile.
Exemple: GPT (OpenAI), Claude Partea pe care o controlezi și care decide calitatea
(Anthropic), Gemini (Google),
Llama (Meta)
Cunoștințe puține și precise bat cunoștințe multe și vagi
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 14 / 49

Trei faze de lucru cu AI
De la o fază la alta, AI-ul face mai mult singur, iar tu supraveghezi mai mult
| 1   | 2   | 3   |
| --- | --- | --- |
aici suntem
| Om cu asistent | Echipă om–agent | Operațiuni cu agenți |
| -------------- | --------------- | -------------------- |
| AI-ul          | AI-ul           | AI-ul                |
răspunde la întrebări agenți făcuți pentru  agenții lucrează singuri
taskuri precise
| Tu  | Tu  | Tu  |
| --- | --- | --- |
întrebi și verifici răspunsul îi pornești și îi supraveghezi stabilești scopurile ș i
monitorizezi
Anul acesta lucrăm în faza 2: tu pornești agentul, tu verifici, tu decizi.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 15 / 49

Prompt, cerere, sesiune
| Prompt |     |     | Cerere (request) | Sesiune |     |     |     |
| ------ | --- | --- | ---------------- | ------- | --- | --- | --- |
mesajul pe care i-l scri i ce pleacă la model: promptu l o conversație, de când o deschiz i
| tu agentului |     |     | tău plus tot contextul | până pornești alta |     |     |     |
| ------------ | --- | --- | ---------------------- | ------------------ | --- | --- | --- |
„Construiește pagina de login după  Pentru un singur prompt, agentul poate  În ea, agentul ține minte ce s-a spus. Într-
| docs/specs/login.md.” |     |     | face mai multe cereri | una nouă, nu |            |     |     |
| --------------------- | --- | --- | --------------------- | ------------ | ---------- | --- | --- |
| Sesiunea 1            |     |     |                       |              | Sesiunea 2 |     |     |
sesiune nouă: agentul nu mai știe nimic din prima
| state.md | prompt 1 | prompt 2 | prompt 3 |     | state.md | prompt 1 | …   |
| -------- | -------- | -------- | -------- | --- | -------- | -------- | --- |
La fiecare cerere, agentul primește La începutul fiecărei sesiuni, citește De la o sesiune la alta rămâne
| AGENTS.md |     |     | docs/state.md | doar ce e scris în repo |     |     |     |
| --------- | --- | --- | ------------- | ----------------------- | --- | --- | --- |
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 16 / 49

Ce primește modelul la fiecare prompt
1 Instrucțiunile uneltei (system prompt) — nu le controlezi
2 AGENTS.md, întreg, la fiecare cerere se plătește la fiecare cerere
3 Numele și descrierea fiecărui skill instalat
4 Documentele și skill-urile încărcate pentru taskul de acum
5 Promptul tău
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 17 / 49

Consecința: un AGENTS.md mic
Ce e în AGENTS.md costă la fiecare cerere; ce e în
Țintă
~40
docs/ sau într-un skill costă doar când e nevoie
Calitatea scade cu mult înainte ca fereastra de context
să fie plină
de rânduri
Un AGENTS.md de 500 de rânduri strică fiecare
cerere, oricât de bun ar fi promptul
sub 450 de tokeni
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 18 / 49

Un singur fișier, mai multe nume
AGENTS.md, CLAUDE.md, GEMINI.md: același lucru, unelte diferite
| FIȘIER              |     | TERMINAL     | Sau symlink, cu o comandă    |
| ------------------- | --- | ------------ | ---------------------------- |
| Pe orice sistem     |     | Linux, macOS | $ ln -s AGENTS.md CLAUDE.md  |
| scrii în CLAUDE.md: |     |              | > mklink CLAUDE.md AGENTS.md |
Windows (cmd)
| @AGENTS.md |     | Pe Windows: terminal deschis ca administrator |     |
| ---------- | --- | --------------------------------------------- | --- |
AGENTS.md
| FIȘIER | Pentru Copilot, separat: | .github/copilot-instructions.md |     |
| ------ | ------------------------ | ------------------------------- | --- |
Read AGENTS.md in the repository root — it is the entry point
for AI agents working here.
CLAUDE.md GEMINI.md
Adică: „Citește AGENTS.md; de acolo pornește orice agent AI din acest repo.”
Trimiteri, nu copii: agenții editează fișierele și copiile ajung să difere
Pe Windows e mai simplu importul: nu cere drepturi speciale
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 19 / 49

Ce scrii în AGENTS.md și ce nu
Scrii Lași pe dinafară
o descriere scurtă a proiectului (una- instrucțiuni de instalare (sunt în README)
două propoziții)
reguli pentru un singur task (merg în docs/ sau într-
doar lucrurile nestandard, de exemplu: fișiere un skill)
simple, fără framework și fără server
liste de fișiere (în câteva săptămâni nu mai sunt
structura pe foldere, nu pe fișiere la zi)
indexul „Where to look”: câte un rând pentru fiecare un AGENTS.md generat de AI din repo (iese lung
document din docs/, care spune când trebuie citit și generic)
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 20 / 49

Exemplu: AGENTS.md pentru laborator
AGENTS.md 21 de rânduri · bin/check: green
# Login page
Lab test app for TAW: a login page in plain HTML, CSS and JavaScript.
## Non-standard
- Plain files only: no framework, no library, no build step.
- No server: open login.html straight from the folder.
- The test account in js/login.js is not a real account.
## Structure
pages at the root · css/ styles · js/ scripts · tests/ browser tests · docs/ knowledge
## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/testing.md: before you say something works
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/ai-log.md: the human's own AI log; read it, never edit it
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 21 / 49

docs/: un subiect pe fișier
Fișier Ce conține
hard-rules.md ce nu se face niciodată, și de ce
architecture.md cum se leagă părțile principale
dev-environment.md cum pornești proiectul: comenzi, porturi, .env
testing.md cum testezi, verificarea rapidă
conventions.md stilul codului, ramuri, mesaje de commit
workflow.md cum livrezi: deploy, versiuni
Fiecare doc are exact un rând în AGENTS.md. Un doc fără rând nu există pentru agent
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 22 / 49

Memoria proiectului e în repo
| docs/state.md | docs/decisions.md | docs/specs/ |
| ------------- | ----------------- | ----------- |
ce e în lucru, întrebări deschise,  de ce s-a decis așa, cu data; se  o specificație pe funcționalitate
| propuneri refuzate. Agentul î l | citește înainte de a redeschide  |     |
| ------------------------------- | -------------------------------- | --- |
| citește primul, la începutu l   | o discuție                       |     |
fiecărei sesiuni
Regula: tot ce trebuie ținut minte despre proiect se scrie în repo. Nu rămâne în chat și nic i
în notițele pe care AI-ul și le face singur pe calculatorul tău
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 23 / 49

Specificația: ce construiește agentul
docs/specs/login.md
# Pagina de login O specificație bună:
Status: draft · Owner: <numele tău>
## Scop scop
Utilizatorul înregistrat intră în aplicație cu e-mail și parolă.
Cont de test: ana@example.com / parola-corecta ce nu face
## Ce nu face
comportament verificabil
- Nu are „Am uitat parola” (vine în semestrul 2).
## Comportament „gata când”
- [ ] Cu e-mailul și parola contului de test, când apăs
„Conectare”, ajung pe pagina principală.
O poți genera cu AI
- [ ] Cât timp un câmp e gol, butonul „Conectare” e dezactivat.
Îi descrii funcționalitatea, iar agentu l
- [ ] Cu date greșite, rămân pe pagină și văd un mesaj de
o scrie după regulile de mai sus. Tu o
eroare pe care îl înțelege orice utilizator.
citești, o corectezi și o aprobi.
## Gata când
- [ ] fiecare linie de comportament e verificată
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 24 / 49

Cum lucrezi cu agentul
Ce faci De ce
un task, o sesiune: pentru task nou, sesiune nouă ce a rămas în context de la taskul vechi îl încurcă la
cel nou
îi spui ce vrei să obții și cu ce condiții, nu pașii planul îl face el; tu hotărăști dacă e bun
îl lași să citească orice; modificările și comenzile le aprobi tu cititul nu strică nimic; de modificări răspunzi tu
citești diff-ul înainte să accepți o modificare „gata” e doar o afirmație, până nu verifici tu
nu scrii în chat parole, chei de API sau alte secrete ce scrii în chat ajunge la provider și se
păstrează acolo
faci commit-uri mici, câte unul pentru fiecare schimbare din istoricul Git vezi ce s-a schimbat și te
poți întoarce
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 25 / 49

Întâi planul, apoi codul
Înainte să scrie cod, agentul îți spune ce are de gând: ce fișiere atinge, în ce pași, ce presupune.
De ce contează Ce verifici în plan
un plan greșit îl corectezi cu o propoziție; un diff greșit acoperă fiecare linie din specificație?
îl citești, îl arunci și o iei de la capăt
atinge doar fișierele de care e nevoie?
vezi ce a înțeles din specificație și ce presupune fără să
adaugă ceva necerut: o bibliotecă, o funcționalitate?
scrie nicăieri
ce presupune și nu scrie în specificație?
prinzi ce nu i-ai cerut înainte să existe codul
planul devine lista după care verifici diff-ul
Cum îl ceri: „Arată-mi întâi planul. Nu scrie cod până nu îl aprob.”
sau modul Plan: în Copilot, Plan din lista de agenți sau /plan; în Claude Code, Shift+Tab
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 26 / 49

Cum îl înveți pe agent
Agentul nu ține minte ce s-a întâmplat în sesiunea trecută. Învață doar ce scrii tu într-un fișier din repo
Ce ai observat Unde scrii lecția
a încălcat o regulă care nu era scrisă docs/hard-rules.md, împreună cu ce s-a întâmplat
a rulat o comandă greșită docs/testing.md sau docs/dev-environment.md
a pus iar în discuție o decizie deja luată docs/decisions.md, cu data și motivul
a propus din nou ceva ce ai refuzat docs/state.md, la „propuneri refuzate”
i-ai explicat a treia oară același lucru într-un skill (cursul de săptămâna viitoare)
Lecția nu se scrie în AGENTS.md, ci în documentul ei din docs/. Scrii o regulă după o greșeală reală, nu ca
să previi una imaginată
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 27 / 49

Unde stă fiecare lucru
Ai aflat ceva ce trebuie ținut minte. Întrebarea la care răspunde îți spune în ce fișier îl scrii:
| Întrebarea | Unde e răspunsul | De știut |
| ---------- | ---------------- | -------- |
Ce este proiectul și ce are neobișnuit?
|     | AGENTS.md | agentul îl primește la fiecare cerere |
| --- | --------- | ------------------------------------- |
Cum se pornește? Cum se testează? docs/<subiect>.md agentul îl citește când are nevoie
La ce se lucrează acum? Ce ai refuzat? docs/state.md la începutul fiecărei sesiuni
De ce ai hotărât așa? docs/decisions.md înainte de a redeschide o decizie
Ce trebuie să facă o funcționalitate? docs/specs/<nume>.md înainte de a o construi
Cum ai lucrat tu cu AI-ul? docs/ai-log.md îl scrii tu, pentru prezentare
| Ce faci mereu la fel? | un skill |     |
| --------------------- | -------- | --- |
cursul de săptămâna viitoare
Cum îți place ție să lucrezi? notițele AI-ului doar pe calculatorul tău, nu în repo
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 28 / 49

Laborator
Laboratorul, pas cu pas
Repo-ul tău din șablon: github.com/Emanuel-University/ai-agent-template
1
„Use this template”, apoi „Create a new repository”, în contul tău; clonezi repo-ul tău, nu șablonul, și î l aici
deschizi în VS Code
2
Configurezi repo-ul cu agentul, până când bin/check e verde slide-urile 30–32
3
Specificația, generată cu agentul și aprobată de tine slide-urile 33–34
4
Promptul pentru cod și planul, citit înainte de cod slide-urile 35–36
5
Verifici diff-ul și aplicația, apoi notezi ce ai decis slide-urile 37–38
6
Testele în browser, scrise și rulate de agent, cu Playwright slide-urile 39–43
7
Notezi: docs/ai-log.md, din ciorna agentului slide-ul 45
Pe fiecare slide de laborator scrie sus la ce pas ești: „Pasul 5 din 7”. Ce spune agentul pe slide-uri e un exemplu: la
fiecare student va fi altfel.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 29 / 49

| Laborator | Pasul 2 din 7 · Configurarea |     |     |
| --------- | ---------------------------- | --- | --- |
bin/check: o comandă, un răspuns
| Ce face |     | Cine îl rulează | La ce e bun |
| ------- | --- | --------------- | ----------- |
Răspunde verde sau roșu și spune  Tu: înainte de commit și înainte să  Afli în câteva secunde ce ai uitat, fără
| exact ce e de reparat |     | spui „merge” | să cauți tu |
| --------------------- | --- | ------------ | ----------- |
Acum verifică doar configurarea  Agentul: înainte să spună „gata”  Verde nu înseamnă „corect”: diff-u l
pentru agent. Mai târziu, și lint-u l (regula e scrisă în docs/testing.md) tot tu îl citești
și testele
| TERMINAL Prima rulare, pe o copie proaspătă a șablonului: roșu, intenționat |                                    |                 |     |
| --------------------------------------------------------------------------- | ---------------------------------- | --------------- | --- |
| $ bin/check                                                                 | pe Windows, în cmd sau PowerShell: | > bin\check.cmd |     |
AGENTS.md
FAIL AGENTS.md still has 4 line(s) with TODO: fill them in or delete them
| ok 22 lines (target: 40 or fewer) |     |     |     |
| --------------------------------- | --- | --- | --- |
…
bin/check: 3 problem(s) to fix
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 30 / 49

Laborator Pasul 2 din 7 · Configurarea exemplu: pagina de login
Configurarea: promptul pentru agent
| tu Promptul |     | agentul | Întreabă, apoi completează |
| ----------- | --- | ------- | -------------------------- |
Prea vag: „configurează repo-ul pentru agent” Exemplu: la fiecare student, agentul pune alte întrebări.
|     |     | agentul | „Ce documente din docs/ nu se aplică?” |
| --- | --- | ------- | -------------------------------------- |
„Configurează acest repo pentru aplicația mea, după pașii 3–6
|     |     | tu  | „dev-environment și architecture” |
| --- | --- | --- | --------------------------------- |
din README.md.
Aplicația: o pagină de login în HTML, CSS și JavaScript, fără  „Cum vrei să fie organizate fișierele?”
agentul
framework, fără server și fără build.
|     |     | tu  | „pagini în rădăcină, css/, js/, tests/” |
| --- | --- | --- | --------------------------------------- |
Întreabă-mă ce nu știi. Nu scrie cod.
|     |     | agentul | „E ceva ce n-aș ghici singur?” |
| --- | --- | ------- | ------------------------------ |
La final rulează bin/check și spune-mi ce ai schimbat.”
|     |     | tu  | „Un cont de test, care nu e real.” |
| --- | --- | --- | ---------------------------------- |
„Aplicația”, pentru proiectul tău: ce face, în linii mari, și cu ce e făcut. Detaliile
Rezultatul: AGENTS.md de pe slide-ul „Exemplu:
funcționalităților merg în specificații.
AGENTS.md pentru laborator”.
| Înainte | După |     | Testul |
| ------- | ---- | --- | ------ |
bin/check e roșu (slide-ul dinainte): ce scrie  Citești diff-ul: e adevărat ce a scris? Apo i Sesiune nouă: „Cum deschid aplicația?”
e lista de făcut. bin/check verde, commit, push. Răspuns bun: login.html, fără server.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 31 / 49

Laborator Pasul 2 din 7 · Configurarea exemple din Cursul 1
Configurarea: alte proiecte
„Configurează acest repo pentru aplicația mea, după pașii 3–6 din README.md. Aplicația: … Întreabă-mă ce nu știi. Nu scrie cod. La fina l
rulează bin/check și spune-mi ce ai schimbat.”
Viață personală Sport și timp liber Agricultură
Cheltuieli între prieteni Terenuri de sport Jurnalul stupinei
Aplicația: un grup de prieteni îș i Aplicația: jucătorii rezervă ore la Aplicația: stupii, tratamentele făcute
notează cheltuielile comune și vede terenurile unui club; administratoru l și cele programate, cu amintiri prin
cine cui datorează. Vue 3 cu Vite ș i gestionează terenurile. Vue 3 SMS. Încă nu am cod; va fi Vue 3
Tailwind; deocamdată fără server, cu Vite și Tailwind, publicată pe cu Vite și Tailwind. SMS-urile vin
datele stau în browser. GitHub Pages. mai târziu.
Nu aici, ci în specificații: Nu aici, ci în specificații: Nu aici, ci în specificații:
cum se împarte o notă inegal cu cât timp înainte se poate anula ce scrie într-un SMS
ce se întâmplă la ieșirea din grup ce vede cineva fără cont cu câte zile înainte se trimite
Același prompt la orice proiect: ce face, în linii mari; cu ce e făcut, precis.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 32 / 49

|     |     |     | Delegi | Verifici | Decizi |
| --- | --- | --- | ------ | -------- | ------ |
Laborator Pasul 3 din 7 · Specificația exemplu: pagina de login
Delegi: promptul pentru specificație
| tu Promptul | agentul | Întreabă, apoi scrie |     |     |     |
| ----------- | ------- | -------------------- | --- | --- | --- |
Prea vag: „scrie specificația pentru login” Exemplu: la fiecare student, agentul pune alte întrebări.
|     | agentul | „Ce cont de test folosesc?” |     |     |     |
| --- | ------- | --------------------------- | --- | --- | --- |
„Scrie specificația pentru login în docs/specs/login.md, după
|     | tu  | „ana@example.com / parola-corecta” |     |     |     |
| --- | --- | ---------------------------------- | --- | --- | --- |
modelul din docs/specs/TEMPLATE.md.
Ce vreau: intrare cu e-mail și parolă; cu datele corecte ajungi pe  „Cu un câmp gol, butonul e activ?”
agentul
pagina principală. Fără «Am uitat parola».
|     | tu  | „Nu, e dezactivat.” |     |     |     |
| --- | --- | ------------------- | --- | --- | --- |
Întreabă-mă ce nu e clar. Nu scrie cod.”
|     | agentul | „Ce vede utilizatorul cu date greșite?” |     |     |     |
| --- | ------- | --------------------------------------- | --- | --- | --- |
Regulile stau în model: patru secțiuni și câte un comportament pe linie, care se  tu „Un mesaj pe înțeles; rămâne pe pagină.”
poate încerca în browser.
Apoi scrie fișierul. Răspunsurile tale devin rânduri din el,
ca pe slide-ul „Specificația”.
AGENTS.md spune ce e proiectul; specificația spune ce face o funcționalitate. O scrie agentul, dar o aprob i
tu, înainte de cod.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 33 / 49

|           |                              |     |                      |     | Delegi | Verifici | Decizi |
| --------- | ---------------------------- | --- | -------------------- | --- | ------ | -------- | ------ |
| Laborator | Pasul 3 din 7 · Specificația |     | exemple din Cursul 1 |     |        |          |        |
Specificația: alte proiecte
„Scrie specificația pentru <funcționalitate> în docs/specs/<nume>.md, după modelul din docs/specs/TEMPLATE.md. Ce vreau: … Întreabă-mă
ce nu e clar. Nu scrie cod.”
Cheltuieli între prieteni Terenuri de sport Jurnalul stupinei
| Adaug o cheltuială |     | Rezerv o oră |     | Programez un tratament |     |     |     |
| ------------------ | --- | ------------ | --- | ---------------------- | --- | --- | --- |
docs/specs/add-expense.md docs/specs/book-slot.md docs/specs/plan-treatment.md
Ce vreau: cine a plătit, cât și pentru  Ce vreau: aleg terenul și o oră liberă ș i Ce vreau: aleg stupul, tratamentul ș i
cine; nota se împarte egal sau pe  o rezerv; pot anula cu cel puțin 24 de  data; în listă apar întâi tratamentele
sume. Fără alte monede deocamdată. ore înainte. Fără plată online. cele mai apropiate. Fără SMS
deocamdată.
| Un rând din „Comportament”: Ana plătește  |     | Un rând din „Comportament”: O oră deja  |     |     |     |     |     |
| ----------------------------------------- | --- | --------------------------------------- | --- | --- | --- | --- | --- |
90 de lei pentru trei, împărțit egal: Bogdan ș i rezervată apare ocupată și nu se poate alege.
Un rând din „Comportament”: Un tratament
Dan îi datorează câte 30.
cu data în trecut nu se poate programa.
O specificație pentru fiecare funcționalitate mică. În „Ce vreau” scrii și ce nu face.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 34 / 49

Delegi Verifici Decizi
Laborator Pasul 4 din 7 · Promptul și planul exemplu: pagina de login
Delegi: promptul pentru cod
tu Promptul agentul Planul, înainte de cod
Prea vag: „fă-mi pagina de login” Exemplu: la fiecare student, planul va fi altul.
1. Creez login.html (formularul) și index.html
„Construiește pagina de login după docs/specs/login.md, doar
2. Scriu stilurile în css/login.css
cu HTML, CSS și JavaScript. Nu adăuga biblioteci. Arată-m i
3. Adaug un link „Am uitat parola” necerut
întâi planul.”
4. În js/login.js: la „Conectare”, verific datele ș i
Specificația e cea aprobată la pasul 3. Planul îl citești înainte să existe codul.
deschid index.html
tu „Fără pasul 3: specificația îl exclude. Restul e bine,
poți începe.”
O propunere necerută se refuză mai ușor în plan decât în cod.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 35 / 49

|     |     |     | Delegi | Verifici | Decizi |
| --- | --- | --- | ------ | -------- | ------ |
Laborator Pasul 4 din 7 · Promptul și planul exemple din Cursul 1
Promptul pentru cod: alte proiecte
„Construiește <funcționalitatea> după docs/specs/<nume>.md, <cu ce>. <Constrângeri>. Arată-mi întâi planul.”
Cheltuieli între prieteni Terenuri de sport Jurnalul stupinei
| Adaug o cheltuială | Rezerv o oră | Programez un tratament |     |     |     |
| ------------------ | ------------ | ---------------------- | --- | --- | --- |
docs/specs/add-expense.md docs/specs/book-slot.md docs/specs/plan-treatment.md
„Construiește adăugarea une i „Construiește rezervarea unei ore  „Construiește programarea unu i
cheltuieli după docs/specs/add- după docs/specs/book-slot.md, în Vue  tratament după docs/specs/plan-
expense.md, în Vue 3 cu Tailwind.  3 cu Tailwind. Fără server  treatment.md, în Vue 3 cu Tailwind.
Datele rămân în browser. Arată-m i deocamdată. Arată-mi întâi planul.” Arată-mi întâi planul.”
întâi planul.”
|     | În plan, atenție la: plată online sau contur i | În plan, atenție la: un serviciu de SMS  |     |     |     |
| --- | ---------------------------------------------- | ---------------------------------------- | --- | --- | --- |
|     | de utilizator, necerute.                       | adăugat din proprie inițiativă.          |     |     |     |
În plan, atenție la: o bibliotecă de conversie
valutară; specificația exclude alte monede.
Același prompt la orice funcționalitate: specificația, cu ce, ce nu adaugi, întâi planul.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 36 / 49

Delegi Verifici Decizi
Laborator Pasul 5 din 7 · Verifici și decizi exemplu: pagina de login
Verifici: diff-ul, apoi aplicația
1. Citești diff-ul 2. Rulezi și încerci fiecare comportament
merge contul de test: ajungi pe pagina principală
new login.html, index.html
new css/login.css
nu merge cu un câmp gol, butonul „Conectare” rămâne activ
new js/login.js
ceri corectarea și verifici din nou
Ce fișiere a atins?
patru, toate din plan de schimbat date greșite: mesajul apare, dar un utilizator nu l-
ar înțelege
A adăugat dependențe?
îl rescrii tu
nu: nicio bibliotecă, niciun script din afară
Poți explica fiecare modificare?
ce nu înțelegi, îl întrebi înainte să accepți
Agentul a spus „gata”. Că un comportament nu merge ai aflat tu, rulând aplicația.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 37 / 49

|     |     |     | Delegi | Verifici | Decizi |
| --- | --- | --- | ------ | -------- | ------ |
Laborator Pasul 5 din 7 · Verifici și decizi exemplu: pagina de login
Decizi: promptul pentru decizii
| tu Promptul | agentul | Scrie, tu citești diff-ul |     |     |     |
| ----------- | ------- | ------------------------- | --- | --- | --- |
Prea vag: „notează ce am decis” Exemplu: la fiecare student va fi altfel.
|     | agentul | „Am scris intrarea în decisions.md și rându l |     |     |     |
| --- | ------- | --------------------------------------------- | --- | --- | --- |
„Notează în docs/decisions.md: fără linkul «Am uitat parola»
în state.md.”
deocamdată, pentru că specificația îl lasă pentru mai târziu.
|     | agentul | „Am adăugat și o decizie: butonul inactiv cu  |     |     |     |
| --- | ------- | --------------------------------------------- | --- | --- | --- |
Adaugă propunerea refuzată în docs/state.md. Arată-mi diff-ul.”
un câmp gol.”
Motivul îl dai tu: e decizia ta, agentul doar o scrie. tu „Aceea e în specificație, nu e o decizie.
Scoate-o.”
FIȘIER docs/decisions.md de ce e proiectul așa FIȘIER docs/state.md agentul îl citește primul
## 2026-10-09: No "Forgot password" yet  ## Rejected proposals
Decision: the login page has no "Forgot password" link.  - 2026-10-09: a "Forgot password" link on
Why: out of scope in docs/specs/login.md; it comes later.    the login page; see docs/decisions.md
Rejected: the link the agent proposed in its plan.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 38 / 49

Laborator Pasul 6 din 7 · Testele
Playwright: testul în browser
Ce este: un program open source care deschide un browser, face pe pagină pașii scriși într-un test ș i
verifică rezultatul.
La ce te ajută Cum îl vezi în acțiune
verifici în browser ce a construit agentul, îi ceri agentului să scrie testele după specificație
comportament cu comportament
vezi pașii în browser, unul câte unul:
testul rămâne în repo: îl rulezi din nou după
npx playwright test --ui
fiecare modificare
în terminal: ce a trecut și ce a picat
nu cere cheie API și rularea nu costă nimic
Un pas: testul numește butonul după rol și text,
await page.getByRole('button', { name: 'Conectare' }).click();
Playwright îl găsește și apasă pe el
goto deschide pagina fill scrie într-un câmp click apasă expect verifică playwright.dev
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 39 / 49

Laborator Pasul 6 din 7 · Testele
Testul în browser: cine ce face
tu Pregătești, o singură dată agentul Face, la fiecare verificare
Node.js 20 sau mai nou. Verifici cu: instalează Playwright și browserul lui
node -v
scrie testele, după specificație
Dacă lipsește: nodejs.org, versiunea LTS
le rulează și îți spune ce a trecut și ce a picat
regula de testare, în docs/testing.md (slide-
ul următor)
atât: fără cheie API, fără cont
TERMINAL Ce rulează agentul, cu aprobarea ta
$ npm init -y Aceleași comenzi pe Windows, macOS și Linux, în folderul repo-ului. Playwright se
$ npm install -D @playwright/test instalează în proiect, nu pe calculator, iar browserul lui se descarcă o singură dată.
$ npx playwright install chromium
Testele nu le scrii tu. Tu îi spui agentului ce să verifice și citești ce a găsit.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 40 / 49

| Laborator |     | Pasul 6 din 7 · Testele |     | exemplu: pagina de login |     |     |
| --------- | --- | ----------------------- | --- | ------------------------ | --- | --- |
Verifici: promptul pentru teste
| tu Promptul |     |     |     |     | agentul | Lucrează, apoi raportează |
| ----------- | --- | --- | --- | --- | ------- | ------------------------- |
Prea vag: „testează pagina de login” Exemplu: la fiecare student va fi altfel.
|     |     |     |     |     | agentul | „Instalez Playwright. Îmi aprobi comenzile?” |
| --- | --- | --- | --- | --- | ------- | -------------------------------------------- |
„Scrie teste pentru fiecare linie din «Comportament» din
|     |     |     |     |     | agentul | „Am scris tests/login.spec.js: 3 teste.” |
| --- | --- | --- | --- | --- | ------- | ---------------------------------------- |
docs/specs/login.md, cum scrie în docs/testing.md. Rulează-le.
Nu modifica aplicația. Spune-mi ce a trecut și ce a picat.”
|     |     |     |     |     | agentul | „2 au trecut, 1 a picat: butonul e activ.” |
| --- | --- | --- | --- | --- | ------- | ------------------------------------------ |
|     |     |     |     |     | tu      | „Nu atinge testul. Repară aplicația.”      |
Regula stă în docs/testing.md, jos: promptul rămâne scurt.
| FIȘIER | docs/testing.md |     | regula o scrii o dată; agentul o citește singur |     |     |     |
| ------ | --------------- | --- | ----------------------------------------------- | --- | --- | --- |
## Browser tests
- Tests live in tests/ and use @playwright/test. - Run: npx playwright test
- One test per Behavior line, named after it. - Keep test-results/ out of Git (.gitignore).
- Find elements by role or label, not by CSS selector. - A failing test is reported, never rewritten to pass.
- Plain files: open login.html from the folder.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 41 / 49

Laborator Pasul 6 din 7 · Testele tests/login.spec.js
Informativ: cum lucrează un test
const { test, expect } = require('@playwright/test'); Cum lucrează
test('correct e-mail and password open the home page', async ({ page }) => { 1. deschide
await page.goto('login.html'); pagina: goto
await page.getByLabel('E-mail').fill('ana@example.com');
2. face pașii, ca un
await page.getByLabel('Parolă').fill('parola-corecta');
utilizator: fill, click
await page.getByRole('button', { name: 'Conectare' }).click();
await expect(page).toHaveURL(/index\.html$/); 3. compară ce
}); găsește cu ce se
aștepta: expect
test('with an empty field the "Conectare" button is disabled', async ({ page }) => {
await page.goto('login.html'); Se potrivesc: trece.
await page.getByLabel('E-mail').fill('ana@example.com'); Nu: pică
await expect(page.getByRole('button', { name: 'Conectare' })).toBeDisabled();
Nu citești fiecare test
});
scris de agent, dar ști i
cum lucrează unul
Pe slide: două din cele
trei teste
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 42 / 49

Laborator Pasul 6 din 7 · Testele
Rulezi și citești rezultatul
TERMINAL $ npx playwright test
✓ 1 tests/login.spec.js:3:1 › correct e-mail and password open the home page
✘ 2 tests/login.spec.js:11:1 › with an empty field the "Conectare" button is disabled
✓ 3 tests/login.spec.js:17:1 › with wrong data an error message appears
Error: expect(locator).toBeDisabled() failed
Expected: disabled
Received: enabled
…
1 failed · 2 passed
Cum citești un test picat Vrei să vezi browserul?
Expected: ce cere specificația. Received: ce face aplicația acum npx playwright test --ui
Butonul e activ cu un câmp gol: greșită e aplicația fiecare pas, cu pagina de dinainte și de după
Când un test pică, se repară aplicația, nu testul.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 43 / 49

Comparație: Playwright și Stagehand
Același pas, apăsarea butonului „Conectare”, scris de agent în două feluri:
Playwright Stagehand
îl folosim playwright.dev alternativa stagehand.dev
Pasul numește exact elementul Pasul e scris în cuvinte
page.getByRole('button', { name: 'Conectare' }) stagehand.act("click the Conectare button")
.click()
Ce îți trebuie?
Ce îți trebuie? Node, Chrome și o cheie API de model
doar Node; browserul și-l instalează singur
Cât costă o rulare?
Cât costă o rulare? un apel la model pentru fiecare pas
nimic: nu e niciun model la mijloc
Dacă mâine butonul se numește „Autentificare”?
Dacă mâine butonul se numește „Autentificare”? de obicei îl găsește tot, după înțeles
testul pică și trebuie reparat
Cine spune dacă e corect?
Cine spune dacă e corect? tu: compari ce a găsit cu specificația
testul însuși, cu expect(…)
La laborator folosim Playwright: nu cere cheie API, iar rularea nu costă nimic.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 44 / 49

|           |     |                        |                          |     |     | Delegi | Verifici | Decizi |
| --------- | --- | ---------------------- | ------------------------ | --- | --- | ------ | -------- | ------ |
| Laborator |     | Pasul 7 din 7 · Notezi | exemplu: pagina de login |     |     |        |          |        |
Notezi: rezumatul și docs/ai-log.md
| tu Promptul |     |     |     | agentul | Ciorna, în chat |     |     |     |
| ----------- | --- | --- | --- | ------- | --------------- | --- | --- | --- |
Prea vag: „scrie tu ai-log-ul” Exemplu: la fiecare student, ciorna va fi alta.
|     |     |     |     | agentul | Generated by AI: page, tests |     |     |     |
| --- | --- | --- | --- | ------- | ---------------------------- | --- | --- | --- |
„Scrie-mi o ciornă pentru intrarea din docs/ai-log.md, cu cele
|     |     |     |     | agentul | Written by me: error messages |     |     |     |
| --- | --- | --- | --- | ------- | ----------------------------- | --- | --- | --- |
patru rânduri, din ce s-a întâmplat în această sesiune. Nu o
| scrie în fișier.” |     |     |     | agentul | Verified: 3 passed          |     | doar testele |     |
| ----------------- | --- | --- | --- | ------- | --------------------------- | --- | ------------ | --- |
|                   |     |     |     | agentul | Decided: no Forgot password |     |              |     |
O corectezi și o scrii tu în fișier, mai ales „Verified”.
Știe ce au verificat testele, nu ce ai verificat tu.
| FIȘIER | docs/ai-log.md | scris de tine · portocaliu: de la agent · albastru: doar tu știi |     |     |     |     |     |     |
| ------ | -------------- | ---------------------------------------------------------------- | --- | --- | --- | --- | --- | --- |
## 2026-10-09: Login page
- Generated by AI: the login page and its browser tests, with Copilot, from docs/specs/login.md.
- Written by me: the error messages; a user would not have understood the agent's.
- Verified by me: ran the app and read the diff. With an empty field the "Conectare" button
  stayed active; asked for a fix and checked again.
- Verified by tests: the agent's Playwright tests, one per behavior line: 3 passed.
- Decided: refused the "Forgot password" link the agent proposed; the spec leaves it out for now.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 45 / 49

Tema: repo-ul proiectului tău
Faci pentru proiectul tău ce am făcut la laborator cu pagina de login.
Repo-ul, configurat pentru agent Prima funcționalitate, cu agentul
1 5
„Use this template” pe șablon: un repo nou, în O construiești cu agentul: îi dai specificația, citeșt i
contul tău, cu numele proiectului planul, rulezi aplicația
2 6
Îl configurezi cu agentul, ca la laborator: în Îi ceri testele Playwright pentru specificație ș i
promptul de configurare descrii proiectul tău citești rezultatul
3 7
Citești diff-ul (e adevărat ce scrie în AGENTS.md?), În docs/ai-log.md: 5–10 observații despre ce a
apoi bin/check verde propus agentul, ce ai schimbat, ce ai verificat
4
Prima specificație în docs/specs/, pentru o
funcționalitate mică: o generezi cu AI, o aprobi tu
Până joi, 15 octombrie · recomandat · la Status 1 contează ce e în repo
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 46 / 49

De făcut
La laborator și până joi, 15 octombrie
La laborator Până joi, 15 octombrie
mâine recomandat
îți prezinți oral tema proiectului; prezentarea tema: repo-ul proiectului tău, configurat
contează ca primul test pentru agent, cu prima funcționalitate (slide-
ul anterior)
îți faci repo-ul din șablon și îl configurezi
construiești cu agentul pagina de login, o
verifici și decizi
îi ceri agentului testele și citești rezultatul
scrii intrarea din docs/ai-log.md, din
ciorna agentului
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 47 / 49

Săptămâna viitoare
AI-2
Agentul tău și
skill-urile lui
Îți faci un agent pentru proiectul tău: nume, descriere, unelte, instrucțiuni
Skill-uri: procedurile pe care le repeți, scrise o dată, folosite de orice unealtă
Vino cu repo-ul proiectului tau configurat azi
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 48 / 49

Întrebări de verificare
(pentru testul de vineri, 16 octombrie)
1. Ce înseamnă „delegi, verifici, decizi” și ce parte 5. De ce CLAUDE.md și .github/copilot-instructions.md
rămâne întotdeauna a ta? doar trimit la AGENTS.md, în loc să fie copii ale lui?
2. Care este testul simplu care deosebește un agent de 6. Agentul a rulat comanda greșită de testare. În ce
un asistent? fișier scrieți lecția și de ce nu în AGENTS.md?
3. Enumerați cele cinci lucruri pe care le primește 7. Adevărat sau fals: o automatizare care are un pas cu
modelul la fiecare prompt. Care se plătește la un model de limbaj este un agent.
fiecare cerere?
8. Ce verificați înainte să acceptați o modificare propusă
4. De ce trebuie AGENTS.md să fie mic și ce se pune de agent?
în docs/?
Sunt întrebări-model: îți arată tipul de întrebări. La test pot apărea și altele, din aceeași materie.
Tehnologii și aplicații web · Curs 2 · 8 octombrie 2026 49 / 49