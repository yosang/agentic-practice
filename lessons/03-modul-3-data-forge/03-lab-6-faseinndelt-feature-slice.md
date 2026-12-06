---
title: "Lab 6. Faseinndelt bygging med feature-slice"
description: "Bygg en trefasers arbeidsflyt med egne filer i references/ per fase, og bruk den til å legge til et nytt endepunkt i demo-app."
order: 3
duration: "40 min"
kind: "lab"
---

## Slik unngår du at agenten løper av gårde med feil løsning

Har du opplevd å be en KI agent om en ny funksjon, bare for å se den endre seks filer på rad med en datamodell du slett ikke ønsket deg?

I denne labben bygger du ferdigheten `feature-slice` som tvinger frem en sunn arbeidsrytme i tre trinn. I stedet for å stappe alle reglene inn i en lang `SKILL.md`, legger vi oppskriften for hver fase i sin egen fil under `references/`.

```text
lab/skills/feature-slice/
├── SKILL.md
└── references/
    ├── phase-1-plan.md
    ├── phase-2-build.md
    └── phase-3-verify.md
```

På den måten laster agenten bare reglene for den fasen den faktisk befinner seg i, og stopper for din godkjenning før en eneste kodelinje blir skrevet.

> **Aktivt workspace.** Jobb fortsatt fra rotmappen `agentic`.

## Steg 1. Opprett mappene

Kjør kommandoen for operativsystemet ditt fra roten av `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/feature-slice/references
```

```bash
# Mac og Linux
mkdir -p lab/skills/feature-slice/references
```

## Steg 2. Skriv de tre fasefilene i references/

Opprett `lab/skills/feature-slice/references/phase-1-plan.md`.

```markdown
# Fase 1. Plan og rammer

Ikke rediger kode i denne fasen.

1. Les prosjektets manifestfil (`project.manifest.json` i prosjektet, eller
   tilhørende `.manifest.json` fil under `lab/manifests/`) for å se rammeverk og
   testkommandoer.
2. Les kun de 2 til 3 filene som er direkte berørt av oppgaven.
3. Skriv en kort plan på maks 10 linjer med hvilke filer som skal endres,
   hvilken datamodell eller API kontrakt som legges til, og hvilke spesialtilfeller
   som må håndteres.
4. STOPP og vent på at brukeren godkjenner planen før du går til Fase 2.
```

Opprett `lab/skills/feature-slice/references/phase-2-build.md`.

```markdown
# Fase 2. Fokusert bygging

Bygg kun det som ble godkjent i Fase 1.

1. Hold endringen liten og avgrenset (helst under 150 til 200 linjer).
2. Ikke rydd eller skriv om urelatert kode i samme runde.
3. Oppdater eller legg til minst en test som beviser at den nye funksjonen
   virker.
4. Gå direkte videre til Fase 3 når endringen er lagret på disk.
```

Opprett `lab/skills/feature-slice/references/phase-3-verify.md`.

```markdown
# Fase 3. Stabilisering og verifisering

1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` (`test`,
   `typecheck`, `lint`, `build`). Hopp kun over kommandoer som er `null`.
2. Hvis en kommando feiler, rett feilen og kjør på nytt (maks 3 forsøk).
3. Fjern eventuell midlertidig feilsøkingskode eller ubrukte variabler.
4. Rapporter nøyaktig hvilke filer som ble endret og hvilke kommandoer som
   bestod.
```

## Steg 3. Skriv hovedfilen SKILL.md

Opprett `lab/skills/feature-slice/SKILL.md`. Legg merke til hvor kort og oversiktlig hovedfilen blir når selve stegene ligger i `references/`.

```markdown
---
name: feature-slice
description: >-
  Bygger en ny funksjon trinnvis i tre faser (plan, fokusert bygging og
  verifisering) styrt av prosjektets manifest. Bruk når du skal legge til en
  ny funksjon, et nytt API endepunkt eller en ny UI komponent.
---

# feature-slice

Trinnvis bygging som holder kontekstbruken lav og hindrer at agenten skriver
kode før planen er godkjent.

## Forutsetning

Les prosjektets manifestfil før du starter (`project.manifest.json` eller
tilhørende fil under `lab/manifests/`). Hvis den ikke finnes, eller hvis
`package.json` eller `discover.mjs` er nyere enn manifestet, kjør
`project-init` (`discover.mjs`) først slik at manifestet alltid er oppdatert.

## Faser som lastes en om gangen

| Fase | Fil som skal leses | Stoppunkt |
| :--- | :--- | :--- |
| Fase 1 | `references/phase-1-plan.md` | Ja, vent på brukerens godkjenning |
| Fase 2 | `references/phase-2-build.md` | Nei, gå videre til Fase 3 |
| Fase 3 | `references/phase-3-verify.md` | Ja, presenter verifisert resultat |
```

## Steg 4. Prøv feature-slice på en ekte oppgave i demo-app

Åpne en **ny chat** med `agentic` som aktivt workspace og send denne bestillingen.

> Bruk `lab/skills/feature-slice` til å legge til et `POST /api/tasks` endepunkt i `demo-app/server.js` som lar oss opprette en ny oppgave med `title` og returnerer `201 Created`, samt `400` hvis `title` mangler.

Du trenger ikke engang nevne `demo-app.manifest.json` i meldingen. Agenten leser `SKILL.md`, finner manifestet du lagde i Lab 5, og laster *kun* `phase-1-plan.md` før den stopper og venter på deg.

![Fase 1 plan fra feature-slice der agenten leser manifestet og stopper før kode skrives](/images/feature-slice-phase-1.jpg)

Følg med på hva som skjer når du svarer *kjør på* (eller tilpasser planen først hvis du vil ha noe annerledes).

1. Agenten rørte ikke en eneste kodefil før du ga grønt lys.
2. I Fase 2 implementerer den kun `POST /api/tasks` og legger til tester i `demo-app/test.mjs`.
3. I Fase 3 ser den i manifestet at `"test": "npm test"` er eneste aktive kommando, kjører den automatisk og bekrefter at alt består.

Men betyr grønne tester at endepunktet faktisk tåler virkelige brukere? I neste leksjon tester vi serveren manuelt og oppdager en klassisk blindsone.
