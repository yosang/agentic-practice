---
title: "Selvgående byggeflyt i demo-app"
description: "Flytt project-init og feature-slice inn i demo-app/.agents/skills/, se alle ferdighetene samarbeide automatisk, og lagre et rent utgangspunkt før Modul 4."
order: 6
duration: "15 min"
kind: "lab"
---

## Fra manuelle referanser til selvgående byggeflyt

Hittil i Modul 3 har du bedt agenten bruke `lab/skills/feature-slice` eksplisitt mens vi bygde og finpusset ferdighetene. Nå gjør vi det samme grepet som på slutten av Modul 2 og legger både `project-init` og `feature-slice` inn i `demo-app/.agents/skills/`.

## Steg 1. Kopier project-init og feature-slice inn i demo-app

> **Aktivt workspace.** Pass på at du har hovedmappen **`agentic` som aktivt workspace** (og at terminalen står i rotmappen `agentic`) før du kjører kommandoene under.

Velg kommandoene for operativsystemet ditt.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force demo-app/.agents/skills
Copy-Item -Recurse -Force lab/skills/project-init demo-app/.agents/skills/
Copy-Item -Recurse -Force lab/skills/feature-slice demo-app/.agents/skills/
```

```bash
# Mac og Linux
mkdir -p demo-app/.agents/skills
cp -r lab/skills/project-init demo-app/.agents/skills/
cp -r lab/skills/feature-slice demo-app/.agents/skills/
```

Du trenger ikke kopiere over `lab/manifests/demo-app.manifest.json`. Siden `feature-slice/SKILL.md` sjekker om manifestet finnes før den starter, vil agenten selv kjøre `project-init` første gang og opprette `demo-app/project.manifest.json` med lokale stier.

## Steg 2. Oppdater skriptstien i demo-app/.agents/skills/project-init/SKILL.md

Åpne kopien i `demo-app/.agents/skills/project-init/SKILL.md` og oppdater punkt 1 slik at den peker til skriptet og manifestet inne i `demo-app/`.

````markdown
1. Kjør skriptet mot prosjektmappen.

```bash
node .agents/skills/project-init/scripts/discover.mjs . project.manifest.json
```
````

## Steg 3. Send en enkel brukerbestilling i en ny chat

> **Bytt workspace for denne testen.** Åpne **`demo-app/` som aktivt workspace** i editoren slik at alle ferdighetene i `demo-app/.agents/skills/` oppdages automatisk.

Start en **helt ny chat** og send bare denne korte setningen, uten å nevne verken `feature-slice`, `project-init`, manifest, faser, Prettier eller tester.

> Legg til mulighet for å markere en oppgave som ferdig.

Se hvordan ferdighetene du har bygget kobler seg på etter tur.

1. Agenten oppdager `.agents/skills/feature-slice/SKILL.md` fordi du ber om en ny funksjon.
2. Den ser at `project.manifest.json` mangler i `demo-app/`, kjører `project-init` (`discover.mjs`) selv og finner både `npm run format` og `npm test`.
3. Den laster kun `references/phase-1-plan.md`, foreslår en kort plan (for eksempel `PATCH /api/tasks/:id` pluss oppdatering av `public/index.html`) og stopper før den rører noen filer.
4. Etter godkjenning bygger den funksjonen og testene i Fase 2, og kjører `npm run format` og `npm test` i Fase 3.
5. Siden kritiske `server.js` ble endret, kan den til og med koble på `proof-verify` fra Modul 2 automatisk før den melder seg ferdig med `### PASS`.

![Agenten bygger funksjonen, kjører tester og starter uavhengig Proof Agent automatisk helt til PASS](/images/feature-slice-auto-proof.jpg)

Legg merke til en fin detalj i skjermbildet over. Da dette bildet ble tatt, lå det fortsatt igjen en gammel feil fra Modul 2 i `server.js` (den utkommenterte `// return;` linjen etter `401` i `/api/admin/export`). Uten at noen ba om det, fanget testene og sikkerhetsreglene i `proof.json` opp feilen og fikk den rettet før kontrollagenten ga grønt lys. Slik føles det når sikkerhetsnettet ditt faktisk jobber for deg.

## Steg 4. Test den ferdige funksjonen i nettleseren og commit milepælen

Start serveren i terminalen inne i `demo-app/` og åpne `http://localhost:4000` i nettleseren.

```bash
npm start
```

> **Viktig.** Ikke åpne `public/index.html` med Live Server i editoren. Live Server viser bare statiske filer på en annen port uten backend, slik at `fetch("/api/tasks")` feiler og listen forblir tom. Kjør alltid `npm start` slik at `server.js` leverer både HTML filen og API endepunktene på `http://localhost:4000`.

Klikk på en oppgave i nettleseren for å markere den som ferdig, og oppdater siden (`F5`) for å bekrefte at endringen ble lagret i serverminnet. Stopp serveren med `Ctrl + C`.

### Lagre milepælen i Git før Modul 4

Commit endringene rett fra terminalen inne i `demo-app/`. Da ligger både Prettier, de nye endepunktene og `.agents/skills/` trygt lagret i din egen fork før Modul 4.

```bash
git add .
git commit -m "Fullfør Modul 3 oppsett og funksjoner i demo-app"
```

## Hva som fortsatt kan glippe før Modul 4

Du så hele verdien i Steg 3. En kort setning i en ny chat satte i gang manifestoppdatering (`project-init`), kort plan med stoppunkt (`feature-slice`), bygging, Prettier, tester og uavhengig kontroll (`proof-verify`) uten at du måtte skrive en lang prompt.

Så langt hviler likevel både rekkefølgen på fasene og kjøringen av sjekkene på at agenten følger instruksjonene frivillig. Når kontekstvinduet koker eller arbeidet går over flere økter, kan modellen hoppe over trinn selv om teksten sier stopp. I Modul 4 låser vi derfor hele kjeden mekanisk med tilstandsfil, lokale hooks og GitHub Actions.

> **Før du går til Modul 4.** Behold **`demo-app/` åpent som aktivt workspace** i editoren. Vi bygger videre direkte i `demo-app/` gjennom både Lab 7 og Lab 8.
