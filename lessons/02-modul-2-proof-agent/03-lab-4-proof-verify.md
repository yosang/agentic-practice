---
title: "Lab 4. Bygg din egen Proof Agent"
description: "Skriv et skript som pakker rå git diff og prosjektregler i en nøytral kontrollpakke, og se en uavhengig kontrollagent fange et sikkerhetshull i demo-app."
order: 3
duration: "45 min"
kind: "lab"
---

## Hold prosess og prosjektdata hver for seg

I denne labben bygger du ferdigheten `proof-verify` inne i `lab/`. Vi splitter oppsettet i tre filer slik at selve ferdigheten ikke inneholder et eneste ord om `demo-app`, og dermed kan gjenbrukes på alle fremtidige prosjekter bare ved å bytte ut en liten JSON fil.

1. `lab/manifests/demo-app.proof.json` som holder terskler og sikkerhetsregler for `demo-app`.
2. `lab/skills/proof-verify/scripts/prepare-diff.mjs` som henter rå `git diff` og setter sammen en ferdig kontrollpakke.
3. `lab/skills/proof-verify/SKILL.md` med den faste instruksen til kontrollagenten.

Vi bruker JSON til manifestet fordi Node leser det rett inn med innebygd `JSON.parse()` uten ekstra pakker.

> **Aktivt workspace.** Jobb fortsatt fra rotmappen `agentic` gjennom hele denne labben.

## Steg 1. Opprett mappene og prosjektets regelfil

Kjør kommandoen for operativsystemet ditt fra roten av `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/manifests, lab/skills/proof-verify/scripts
```

```bash
# Mac og Linux
mkdir -p lab/manifests lab/skills/proof-verify/scripts
```

Opprett filen `lab/manifests/demo-app.proof.json` og lim inn innholdet under.

```json
{
  "project": "demo-app",
  "thresholds": {
    "minFilesChanged": 3,
    "alwaysVerify": ["server.js", "auth", ".env", "Dockerfile"]
  },
  "rules": [
    "Endepunktet /api/admin/export skal alltid kreve x-admin-token og svare 401 ved feil eller manglende token.",
    "Ingen nye ruter skal eksponere miljøvariabler eller hemmeligheter i JSON svar.",
    "Alle eksisterende tester i demo-app skal fortsatt bestå."
  ]
}
```

## Steg 2. Skriv skriptet som bygger kontrollpakken

Opprett filen `lab/skills/proof-verify/scripts/prepare-diff.mjs` og lim inn koden under.

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const targetRepo = process.argv[2] || ".";
const configPath = process.argv[3];

/**
 * Kjører en git kommando i valgt mappe og returnerer tekstsvaret direkte.
 * execFileSync sender argumentene som en tabell uten skalltolkning, slik at
 * spesialtegn i filnavn håndteres trygt.
 * @param {string[]} args
 * @returns {string}
 */
function runGit(args) {
    return execFileSync("git", args, {
        cwd: path.resolve(targetRepo),
        encoding: "utf8",
    }).trim();
}

// Del 1: Spør Git hvilke filer i målmappen som er endret eller nyopprettet, og hent selve kodeendringene
const trackedRaw = runGit(["diff", "--name-only", "."]);
const untrackedRaw = runGit(["ls-files", "--others", "--exclude-standard", "."]);
const changedFiles = [
    ...(trackedRaw ? trackedRaw.split(/\r?\n/) : []),
    ...(untrackedRaw ? untrackedRaw.split(/\r?\n/) : []),
];
const diffText = runGit(["diff", "."]);

if (changedFiles.length === 0) {
    console.log("Ingen ucommitede endringer funnet i arbeidsmappen.");
    process.exit(0);
}

// Del 2: Last prosjektets terskler og regler fra JSON filen (eller bruk enkle standardverdier)
let config = {
    project: path.basename(path.resolve(targetRepo)),
    thresholds: { minFilesChanged: 3, alwaysVerify: [] },
    rules: [],
};

if (configPath && fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8"));
}

// Marker kontroll som påkrevd ved mange endrede filer, eller når en følsom fil (som server.js) er rørt
const sensitiveHits = changedFiles.filter((file) =>
    config.thresholds.alwaysVerify.some((pattern) => file.includes(pattern))
);

const shouldVerify =
    changedFiles.length >= config.thresholds.minFilesChanged || sensitiveHits.length > 0;

// Del 3: Skriv ut en ren kontrollpakke med kun fakta, regler og rå diff (null støy fra chatten)
console.log("# KONTROLLPAKKE FOR UAVHENGIG VERIFISERING");
console.log("");
console.log(`Prosjekt: ${config.project}`);
console.log(`Antall endrede filer: ${changedFiles.length}`);
console.log(`Kritiske treff: ${sensitiveHits.length > 0 ? sensitiveHits.join(", ") : "Ingen"}`);
console.log(`Anbefalt kontroll: ${shouldVerify ? "PÅKREVD" : "VALGFRI"}`);
console.log("");
console.log("## Endrede filer");

for (const file of changedFiles) {
    console.log(`- ${file}`);
}

if (config.rules.length > 0) {
    console.log("");
    console.log("## Regler som skal sjekkes");

    for (const rule of config.rules) {
        console.log(`- ${rule}`);
    }
}

console.log("");
console.log("## Faktisk git diff");
console.log("```diff");
console.log(diffText);
console.log("```");
```

### Hva dette skriptet løser

- `execFileSync("git", ["diff", "."])` og `ls-files --others` henter både endrede og nyopprettede filer kun innenfor valgt mappe, helt uavhengig av hva en agent påstår at den har gjort.
- `shouldVerify` slår fast om kontrollen er `PÅKREVD` eller `VALGFRI` ut fra tersklene i `demo-app.proof.json`.
- Utskriften er klar til å sendes rett til en fersk kontrollagent uten å ta med seg et eneste ord fra byggechatten.

## Steg 3. Skriv SKILL.md for kontrollagenten

Opprett filen `lab/skills/proof-verify/SKILL.md` og lim inn innholdet under.

```markdown
---
name: proof-verify
description: >-
  Uavhengig kontroll av kodeendringer etter Proof Agent mønsteret. Bruk alltid
  når tre eller flere filer er endret, når kritiske filer er rørt, eller når
  brukeren ber om uavhengig verifisering før commit.
---

# proof-verify

Agenten som skrev koden får aldri godkjenne sitt eget arbeid.

## Arbeidsflyt

1. Kjør `node lab/skills/proof-verify/scripts/prepare-diff.mjs <repo> <manifest>`
   for å hente rå `git diff` og prosjektets regler.
2. Start en separat subagent uten chathistorikk fra byggingen (eller be brukeren
   lime kontrollpakken inn i en fersk chat hvis verktøyet ikke støtter subagenter).
   Gi kun den opprinnelige bestillingen og kontrollpakken fra steg 1.
3. Krev at kontrollagenten svarer med nøyaktig en overskrift øverst i svaret
   (`### PASS`, `### FAIL` eller `### PARTIAL`).

## Krav til kontrollagenten

- Ikke stol på arbeideragentens oppsummering.
- Hvis koden oppfyller bestillingen og reglene uten reelle feil, svar `### PASS`
  og stopp. Ikke finn opp teoretiske problemer eller gjør stilpreferanser om til
  `### FAIL`.
- Hvert funn under `### FAIL` skal oppgi filnavn, linje fra diffen og konkret
  konsekvens.
- Hvis koden eller testene ikke ble kjørt, bruk `### PARTIAL` i stedet for å
  gjette at alt virker.
```

## Steg 4. Test Proof Agent mot en bevisst sikkerhetsfeil i demo-app

Siden du klonet repoet med Git og committet `index.html` i Lab 3, vil `git diff` nå bare vise nye endringer du gjør herfra. (Skulle du senere teste `prepare-diff.mjs` i en helt ny mappe som aldri har vært i Git før, må du først kjøre `git init` og lage en første commit.)

Åpne `demo-app/server.js` og lag en stille sikkerhetsfeil i `/api/admin/export` (rundt linje 25 til 29) ved å kommentere ut `return;` inne i `if (!expectedToken || token !== expectedToken)` blokken. Lagre filen **uten** å committe.

Kjør skriptet ditt mot `demo-app` i terminalen.

```bash
node lab/skills/proof-verify/scripts/prepare-diff.mjs demo-app lab/manifests/demo-app.proof.json
```

Se på utskriften i terminalen. Fordi `server.js` står i `alwaysVerify` listen, markerer skriptet automatisk `Kritiske treff: demo-app/server.js` og `Anbefalt kontroll: PÅKREVD`, etterfulgt av reglene fra JSON filen og selve diffen.

Test nå selve kontrollen i editoren du bruker.

Bruker du **VS Code med GitHub Copilot eller Cursor**, kopierer du hele utskriften fra terminalen, åpner en **helt ny chat**, og skriver *Kontroller denne diffen etter reglene i `lab/skills/proof-verify/SKILL.md`* før du limer inn kontrollpakken.

Bruker du **Google Antigravity**, åpner du en ny chat og ber agenten sende kontrollpakken til en uavhengig subagent etter reglene i `lab/skills/proof-verify/SKILL.md`.

Kontrollagenten skal umiddelbart svare `### FAIL`, peke rett på den utkommenterte `return;` linjen i `demo-app/server.js`, og forklare at serveren både svarer `401` og deretter fortsetter videre ned til linje 30 der den prøver å sende eksportdataene likevel.

Rull tilbake testendringen når du har sett `FAIL` dommen i praksis.

```bash
git checkout -- demo-app/server.js
```

## Sjekk at du henger med før vi går videre

Prøv gjerne ett lite eksperiment på 30 sekunder for å se terskelen i aksjon. Legg inn et helt uskyldig mellomrom eller et ord i `demo-app/README.md`, og kjør `prepare-diff.mjs` på nytt. Da ser du at skriptet svarer `Kritiske treff: Ingen` og `Anbefalt kontroll: VALGFRI` fordi kun en ufarlig fil ble rørt. Rull tilbake med `git checkout -- demo-app/README.md`.

Slik unngår du at sikkerhetssjekken bremser deg på små pirk, samtidig som den slår full alarm så snart noen rører `server.js` eller endrer mange filer på en gang. I siste leksjon i Modul 2 flytter vi både `copy-guard` og `proof-verify` inn i `demo-app/.agents/skills/` så agenten kjører hele sjekken selv.
