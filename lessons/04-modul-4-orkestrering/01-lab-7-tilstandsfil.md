---
title: "Lab 7. Tilstandsfil og fasesjekk"
description: "Bygg en mekanisk fasesjekk med tilstandsfil (verify-phase.mjs) i demo-app, og koble feature-slice sammen med proof-verify i en sammenhengende kjede."
order: 1
duration: "25 min"
kind: "lab"
---

## Hvorfor mekanisk fasesjekk slår gode intensjoner

Husker du hva som skjedde i *Manuell verifisering* i Modul 3 da du ba om duplikatsjekk i samme chat? Agenten hoppet rett forbi Fase 1 fordi setningen `STOPP og vent på godkjenning` bare var myk tekst. Det samme skjer lett når du jobber på en større oppgave over flere dager, kaster en lang chat, og åpner en ny samtale for å fortsette der du slapp.

I **Data Forge** løses dette med en enkel JSON fil under `.build-state/` og et lite sjekkskript som nekter Fase 2 å starte før Fase 1 står oppført som godkjent på disk. Fordi `feature-slice` og `proof-verify` allerede ligger klare i `demo-app/.agents/skills/` fra Modul 3, bygger vi denne fasesjekken (`verify-phase.mjs`) rett på plass inne i `demo-app/`.

> **Aktivt workspace.** Behold **`demo-app/` åpent som eget workspace** fra slutten av Modul 3 (åpne `demo-app/` med `File` og `Open Folder` hvis du ikke allerede står der).

## Steg 1. Opprett skriptmappen og .build-state

Kjør kommandoen for operativsystemet ditt i terminalen inne i `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/feature-slice/scripts, .build-state
```

```bash
# Mac og Linux
mkdir -p .agents/skills/feature-slice/scripts .build-state
```

## Steg 2. Skriv skriptet verify-phase.mjs

Opprett `.agents/skills/feature-slice/scripts/verify-phase.mjs` inne i `demo-app/` og lim inn koden under.

```javascript
import fs from "node:fs";
import path from "node:path";

/**
 * Faseport for feature-slice. Sjekker at forrige fase står oppført som fullført
 * på disk før neste fase får starte.
 * Exit koder: 0 = grønt lys, 1 = blokkert av manglende tilstand, 2 = ugyldige argumenter.
 */
const buildId = process.argv[2];
const nextPhase = Number(process.argv[3]);

// Fase 1 har ingen forkunnskaper, så sjekken gjelder fra Fase 2 og oppover
if (!buildId || !Number.isInteger(nextPhase) || nextPhase < 2) {
    console.error("Bruk: node verify-phase.mjs <build-id> <fase-nummer-fra-2>");
    process.exit(2);
}

// Les tilstandsfilen fra disk og bekreft at forrige fase er ferdig
const statePath = path.resolve(".build-state", `${buildId}.json`);

if (!fs.existsSync(statePath)) {
    console.error(`STOPP. Fant ingen tilstandsfil for "${buildId}". Kjør Fase 1 først.`);
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const requiredPhase = nextPhase - 1;
const completed = Array.isArray(state.completedPhases) ? state.completedPhases : [];

if (!completed.includes(requiredPhase)) {
    console.error(
        `STOPP. Kan ikke starte Fase ${nextPhase} fordi Fase ${requiredPhase} ikke er markert som fullført i ${statePath}.`
    );
    process.exit(1);
}

console.log(`PASS. Klar for Fase ${nextPhase} på "${buildId}".`);
process.exit(0);
```

## Steg 3. Test både rød og grønn fasesjekk

Prøv først å starte Fase 2 før det finnes noen tilstandsfil på disk.

```bash
node .agents/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Skriptet nekter og avslutter med exit kode `1`.

```text
STOPP. Fant ingen tilstandsfil for "add-task-api". Kjør Fase 1 først.
```

Opprett nå filen `.build-state/add-task-api.json` inne i `demo-app/` for å simulere en godkjent Fase 1.

```json
{
  "buildId": "add-task-api",
  "project": "demo-app",
  "completedPhases": [1],
  "approvedPlan": "Legg til POST /api/tasks i server.js og test i test.mjs."
}
```

Kjør kommandoen på nytt.

```bash
node .agents/skills/feature-slice/scripts/verify-phase.mjs add-task-api 2
```

Nå svarer terminalen med grønt lys.

```text
PASS. Klar for Fase 2 på "add-task-api".
```

Til vanlig skal *ikke* du skrive disse filene for hånd. Når en agent jobber gjennom `feature-slice`, oppretter og oppdaterer den selv tilstandsfilen etter hver godkjente fase, og kjører `verify-phase.mjs` før neste fase får starte. Slett den simulerte testfilen `.build-state/add-task-api.json` nå slik at mappen er ren før neste steg.

## Steg 4. Koble tilstandsfilen og proof-verify inn i feature-slice

Legg inn disse korte punktene i de tre fasefilene under `.agents/skills/feature-slice/references/` inne i `demo-app/`.

1. Nederst i `phase-1-plan.md` (etter punkt 4).

```markdown
5. Når brukeren har godkjent planen, opprett `.build-state/<build-id>.json`
   med `"completedPhases": [1]` og en kort oppsummering i `"approvedPlan"`.
```

2. Øverst og nederst i `phase-2-build.md`.

```markdown
0. Kjør `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 2`
   før du endrer kode. Stopp umiddelbart hvis skriptet returnerer feil.
```

```markdown
6. Oppdater `.build-state/<build-id>.json` til `"completedPhases": [1, 2]`
   før du går videre til Fase 3.
```

3. Øverst og nederst i `phase-3-verify.md` (der punkt 5 også binder sammen `feature-slice` med `proof-verify` fra Modul 2).

```markdown
0. Kjør `node .agents/skills/feature-slice/scripts/verify-phase.mjs <build-id> 3`
   før du starter verifiseringen.
```

```markdown
5. Når alle tester i manifestet har bestått, kjør `.agents/skills/proof-verify/SKILL.md`
   (`prepare-diff.mjs`) og gjennomfør uavhengig kontroll før du foreslår commit.
```

Med disse linjene har du bundet sammen planlegging, mekanisk fasesjekk, fokusert bygging, formatering, automatiske tester og uavhengig kontroll i en sammenhengende kjede.

## Steg 5. Test hele kjeden selvgående i demo-app

Start en **helt ny chat** med `demo-app/` som aktivt workspace og send denne brukerbestillingen, uten å nevne verken `GET /api/tasks`, tilstandsfil, `verify-phase.mjs` eller faser.

> Legg til mulighet for å filtrere oppgaver på alle, aktive og ferdige.

Legg merke til effekten av å bestille fra **brukerens ståsted** fremfor smalt på API nivå. I Fase 1 tar planen med både `server.js`, filterknapper i `public/index.html` og tester i `test.mjs`, og stopper før en eneste kodelinje blir skrevet. Hadde du bare bedt om en query parameter på `GET /api/tasks`, ville `feature-slice` holdt seg strengt til planen og latt `public/index.html` ligge urørt.

![Fase 1 plan på brukernivå inkluderer både server.js, index.html og test.mjs](/images/lab-7-challenge-plan.jpg)

Godkjenn planen, og følg med på at alle leddene slår inn etter tur gjennom tilstandsfilen i `.build-state/`, `verify-phase.mjs`, `npm run format`, `npm test` og uavhengig `proof-verify` kontroll.

![Hele kjeden fullført med tilstandsfil, tester, UI oppdatering og uavhengig kontroll](/images/lab-7-challenge-done.jpg)

Ta en titt inne i `.build-state/`. Der ligger JSON sporet agenten selv opprettet og oppdaterte til `"completedPhases": [1, 2, 3]`. På en travel studiedag kan du godkjenne Fase 1 før lunsj, lukke editoren og fortsette i en helt fersk chat på kvelden uten å forklare bakgrunnen på nytt. Mappen `.build-state/` ligger allerede i `.gitignore` slik at midlertidig tilstand holdes utenfor Git.

## Hva er egentlig vitsen med alt dette oppsettet

I en liten øvingsapp er det helt naturlig å kjenne på at rammene tar litt tid å rigge første gang. Gevinsten merker du så snart kodebasen vokser over flere uker, fordi de ferdige mappene i `.agents/skills/` kopieres rett videre til neste prosjekt og fanger stille feil på et halvt minutt fremfor en hel kveld med feilsøking før innlevering.

> **Før du går til Lab 8.** Behold **`demo-app/` åpent som aktivt workspace** i editoren, slik at vi kan legge inn prosjektregler (`AGENTS.md`) og en lokal `Stop` hook rett i `demo-app/`.
