---
title: "Lab 5. Bygg prosjektskanneren project-init"
description: "Skriv et Node skript som skanner et vilkårlig prosjekt og genererer et nøyaktig prosjektmanifest uten gjetting."
order: 2
duration: "35 min"
kind: "lab"
---

## La et skript kartlegge prosjektet for deg

Å skrive manifestfiler for hånd er kjedelig, og man glemmer fort å oppdatere dem når `package.json` endrer seg. Derfor starter vi Modul 3 med å bygge `project-init` inne i `lab/skills/project-init/`.

Skriptet undersøker et hvilket som helst JavaScript eller TypeScript prosjekt og spytter ut et ferdig JSON manifest med språk, rammeverk, mappestruktur og eksakte kommandoer.

> **Aktivt workspace.** Pass på at du har hovedmappen `agentic` åpen som workspace i editoren (bytt tilbake hvis du fortsatt står inne i `demo-app/` etter slutten av Modul 2).

## Steg 1. Opprett mappene

Kjør kommandoen for operativsystemet ditt fra roten av `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/project-init/scripts
```

```bash
# Mac og Linux
mkdir -p lab/skills/project-init/scripts
```

## Steg 2. Skriv skannerskriptet i Node

Opprett filen `lab/skills/project-init/scripts/discover.mjs` og lim inn koden under.

```javascript
import fs from "node:fs";
import path from "node:path";

// Del 1: Sjekk at en prosjektmappe ble sendt inn og at den inneholder package.json
const targetDir = process.argv[2];

if (!targetDir) {
    console.error("Bruk: node discover.mjs <prosjektmappe> [output-fil]");
    process.exit(2);
}

const root = path.resolve(targetDir);
const pkgPath = path.join(root, "package.json");

if (!fs.existsSync(pkgPath)) {
    console.error(`Fant ingen package.json i ${root}`);
    process.exit(1);
}

// Del 2: Les skript, pakker, toppnivåfiler, rammeverk og språk rett fra disken
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const scripts = pkg.scripts || {};
const deps = {
    ...(pkg.dependencies || {}),
    ...(pkg.devDependencies || {}),
};

const topEntries = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => !["node_modules", ".git", ".next"].includes(e.name))
    .map((e) => (e.isDirectory() ? `${e.name}/` : e.name))
    .sort();

const framework = deps.next
    ? "nextjs"
    : deps.react
        ? "react"
        : deps.express
            ? "express"
            : "node-builtin";

const language = fs.existsSync(path.join(root, "tsconfig.json")) ? "typescript" : "javascript";

// Del 3: Sett manglende npm skript til null slik at agenter aldri gjetter kommandoer som ikke finnes
const manifest = {
    manifestVersion: "1.0",
    project: {
        name: pkg.name || path.basename(root),
        rootDir: targetDir,
        language,
        framework,
    },
    commands: {
        dev: scripts.dev ? "npm run dev" : null,
        build: scripts.build ? "npm run build" : null,
        test: scripts.test ? "npm test" : null,
        typecheck: scripts.typecheck ? "npm run typecheck" : null,
        lint: scripts.lint ? "npm run lint" : null,
    },
    structure: topEntries,
};

// Del 4: Lagre til fil hvis sti ble sendt med som andre argument, ellers skriv til terminalen
const outputPath = process.argv[3];
const json = JSON.stringify(manifest, null, 2);

if (outputPath) {
    fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
    fs.writeFileSync(path.resolve(outputPath), `${json}\n`, "utf8");
    console.log(`Skrev manifest til ${outputPath}`);
} else {
    console.log(json);
}
```

### Hvorfor `null` er viktigere enn det ser ut som

Uten et manifest vil en KI agent ofte prøve `npm run lint` eller `npm run build` av gammel vane, få en feilmelding i terminalen, og kaste bort både tid og kontekst på å feilsøke en kommando prosjektet aldri har hatt. Når `discover.mjs` setter manglende kommandoer til `null`, ser agenten med en gang hva som faktisk finnes og hopper rett over resten.

## Steg 3. Skriv SKILL.md for project-init

Opprett filen `lab/skills/project-init/SKILL.md` og lim inn innholdet under.

````markdown
---
name: project-init
description: >-
  Kartlegger et JavaScript eller TypeScript prosjekt og genererer et ferdig
  prosjektmanifest (project.manifest.json) med kommandoer, rammeverk og
  mappestruktur. Kjør når du starter på et nytt prosjekt eller når manifestet
  mangler eller er utdatert.
---

# project-init

Genererer et nøytralt prosjektmanifest slik at andre ferdigheter slipper å
gjette rammeverk, mappestruktur eller testkommandoer.

## Slik kjører du ferdigheten

1. Kjør skriptet mot prosjektmappen.

```bash
node lab/skills/project-init/scripts/discover.mjs <prosjektmappe> lab/manifests/<navn>.manifest.json
```

2. Les den genererte filen og vis et kort sammendrag til brukeren.
3. Spør kun om verdier skriptet ikke kan oppdage selv, for eksempel hvilke
   filer som er sikkerhetskritiske.
````

## Steg 4. Sammenlign demo-app og selve kursportalen

Kjør først skriptet mot `demo-app/` og lagre resultatet til `lab/manifests/demo-app.manifest.json`.

```bash
node lab/skills/project-init/scripts/discover.mjs demo-app lab/manifests/demo-app.manifest.json
```

Åpne den genererte filen `lab/manifests/demo-app.manifest.json`. Der ser du hele profilen til øvingsappen (inkludert `.agents/` og `proof.json` hvis du fullførte slutten av Modul 2).

```json
{
  "manifestVersion": "1.0",
  "project": {
    "name": "workshop-demo-app",
    "rootDir": "demo-app",
    "language": "javascript",
    "framework": "node-builtin"
  },
  "commands": {
    "dev": null,
    "build": null,
    "test": "npm test",
    "typecheck": null,
    "lint": null
  },
  "structure": [
    ".agents/",
    "README.md",
    "package.json",
    "proof.json",
    "public/",
    "server.js",
    "test.mjs"
  ]
}
```

Test deretter nøyaktig det samme skriptet mot roten av selve kursportalen (`.`) uten å lagre til fil.

```bash
node lab/skills/project-init/scripts/discover.mjs .
```

Se på forskjellen i terminalen. Skriptet oppdager automatisk `"language": "typescript"`, `"framework": "nextjs"` og kommandoene `dev`, `build` og `typecheck`, mens `lint` blir stående som `null`. Samme skript håndterer to helt ulike kodebaser uten at du endret en linje. I neste lab lar vi byggeferdigheten `feature-slice` bruke dette manifestet til å styre utviklingen.
