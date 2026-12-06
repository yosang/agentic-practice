---
title: "Lab 3. Bygg ditt første sjekkskript"
description: "Gjør språkreglene fra Modul 1 om til et lynraskt Node skript i copy-guard, og fang tre innebygde feil i demo-app med eksakt linjenummer."
order: 1
duration: "35 min"
kind: "lab"
---

## Fra myke tekstregler til harde fakta

I Modul 1 så du hvor langt du kommer med korte tekstregler i `AGENTS.md` og `SKILL.md`. Et godt prinsipp videre er å skille mellom oppgaver som krever **skjønn** (strukturere CSS, skrive lesbar tekst eller planlegge en ny rute) og oppgaver som krever **mekanisk presisjon** (finne forbudte tegn med linjenummer, hente rå `git diff` eller kjøre tester).

I Lab 2 la vi reglene mot tankestreker, midtpunkt og kolon i overskrifter inn som ren tekst i `clean-ui/SKILL.md`. Så snart et prosjekt vokser kan en språkmodell likevel glippe og overse en linje. Et lite Node skript bruker derimot null tokens, kjører på et tidels sekund, og gir nøyaktig samme svar hver eneste gang (*deterministisk*). Finner skriptet et brudd avslutter det med exit kode `1`, og er alt rent får du `0`.

I denne øvelsen lager du ferdigheten `copy-guard` inne i `lab/` med to filer, helt uten eksterne npm pakker.

1. `lab/skills/copy-guard/SKILL.md` som forteller agenten når og hvordan skriptet skal kjøres.
2. `lab/skills/copy-guard/scripts/check-copy.mjs` som skanner tekstfiler og stopper med exit kode `1` ved tankestreker (`—` eller `–`), midtpunkt (`·`) eller kolon i en overskrift.

> **Aktivt workspace og rask sjekk av øvingsappen.** Jobb fra rotmappen `agentic` gjennom hele denne labben. Fra og med Modul 2 tester vi skriptene våre mot `demo-app/`, som krever Node 20 eller nyere. Kjør gjerne `node -v` og `npm --prefix demo-app test` i terminalen først så du ser at testene svarer `Alle tester i demo-app bestod.` Vil du titte på selve appen i nettleseren, kjører du `npm --prefix demo-app start` og åpner `http://localhost:4000`.

## Steg 1. Opprett mappene

Kjør kommandoen for operativsystemet ditt i terminalen fra roten av `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/copy-guard/scripts
```

```bash
# Mac og Linux
mkdir -p lab/skills/copy-guard/scripts
```

## Steg 2. Skriv SKILL.md med tydelig YAML utløser

Opprett filen `lab/skills/copy-guard/SKILL.md` og lim inn innholdet under.

````markdown
---
name: copy-guard
description: >-
  Mekanisk språksjekk for HTML, Markdown og UI tekst. Kjør alltid
  etter redigering av tekstfiler for å fange tankestreker, midtpunkt og
  kolon i overskrifter med eksakt linjenummer.
---

# copy-guard

Språkmodeller skriver ofte tankestreker, midtpunkt og kolon i overskrifter
selv når de får beskjed om å la være. Denne ferdigheten overlater selve
kontrollen til et skript i stedet for gjetting.

## Når du skal kjøre sjekken

Kjør skriptet etter enhver endring i `.html`, `.md` eller `.txt` filer før du
melder deg ferdig.

## Kommando

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs <mappe-eller-fil>
```

## Hva du gjør ved feil

- Exit kode `0` betyr null funn. Du kan gå videre.
- Exit kode `1` lister hver feil med filsti og linjenummer. Rett alle linjene
  og kjør skriptet på nytt til det returnerer `0`.
````

Legg merke til to grep her. YAML feltet `description` sier både *hva* ferdigheten gjør og *når* den skal kjøres, og hele filen er under 35 linjer.

## Steg 3. Skriv selve skriptet i Node

Opprett filen `lab/skills/copy-guard/scripts/check-copy.mjs` og lim inn koden under. Du trenger ikke kunne skrive hvert regex mønster i hodet. Fokuser på hovedflyten i de tre delene (finne filer, sjekke hver linje og avslutte med exit kode `0` eller `1`), så bryter vi ned nøkkeldelene rett under koden.

```javascript
import fs from "node:fs";
import path from "node:path";

const ALLOWED_EXTENSIONS = new Set([".md", ".html", ".txt"]);
const IGNORED_DIRS = new Set(["node_modules", ".git", ".next", ".agents", ".build-state"]);

/**
 * Finner alle relevante tekstfiler fra en enkeltfil eller en hel mappestruktur,
 * og hopper over tunge systemmapper som node_modules, .git og .next.
 * @param {string} targetPath
 * @returns {string[]} Liste med filstier som skal sjekkes
 */
function collectFiles(targetPath) {
    const stat = fs.statSync(targetPath);

    if (stat.isFile()) {
        return [targetPath];
    }

    const results = [];

    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        if (IGNORED_DIRS.has(entry.name)) continue;

        const fullPath = path.join(targetPath, entry.name);

        // Gå rekursivt inn i undermapper slik at alle nivåer blir med
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath));
        } else if (ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
            results.push(fullPath);
        }
    }

    return results;
}

/**
 * Sjekker linjene i en fil og returnerer en liste med eventuelle regelbrudd.
 * @param {string} filePath
 * @returns {Array<{ filePath: string, lineNumber: number, rule: string, text: string }>}
 */
function checkFile(filePath) {
    // Støtt linjeskift på både Windows (CRLF) og Mac/Linux (LF)
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    const findings = [];

    let inCodeBlock = false;

    lines.forEach((line, index) => {
        const lineNumber = index + 1;

        // Hopp over kodeblokker i Markdown slik at ekte kodeeksempler ikke gir utslag
        if (line.trim().startsWith("```")) {
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) return;

        // Fjern inline kode i enkle backticks før tegnsjekk så regelbeskrivelser ikke gir falsk alarm
        const proseLine = line.replace(/`[^`]*`/g, "");

        // Fang lang og kort tankestrek (— og –), men la vanlig bindestrek (-) passere
        if (proseLine.includes("—") || proseLine.includes("–")) {
            findings.push({ filePath, lineNumber, rule: "Inneholder tankestrek", text: line.trim() });
        }

        // Fang midtpunkt (·), ikke vanlig punktum (.)
        if (proseLine.includes("·")) {
            findings.push({ filePath, lineNumber, rule: "Inneholder midtpunkt", text: line.trim() });
        }

        // Sjekk etter kolon i Markdown (# Tittel:) eller HTML (<h1>Tittel:</h1>) overskrifter
        const isMarkdownHeading = /^#{1,6}\s+.*:/.test(line);
        const isHtmlHeading = /<h[1-6][^>]*>[^<]*:[^<]*<\/h[1-6]>/i.test(line);

        if (isMarkdownHeading || isHtmlHeading) {
            findings.push({ filePath, lineNumber, rule: "Kolon i overskrift", text: line.trim() });
        }
    });

    return findings;
}

// Les målmappen eller filen fra kommandolinjen (0 = grønt, 1 = funn, 2 = mangler argument)
const target = process.argv[2];

if (!target) {
    console.error("Bruk: node check-copy.mjs <fil-eller-mappe>");
    process.exit(2);
}

const files = collectFiles(path.resolve(target));
const allFindings = files.flatMap(checkFile);

// Exit kode 1 lar både kodeagenter og GitHub Actions fange opp feilen automatisk
if (allFindings.length > 0) {
    for (const item of allFindings) {
        console.log(`${item.filePath}:${item.lineNumber} [${item.rule}] ${item.text}`);
    }
    console.error(`\nFant ${allFindings.length} regelbrudd.`);
    process.exit(1);
}

console.log(`OK. Sjekket ${files.length} filer uten funn.`);
process.exit(0);
```

### Slik fungerer nøkkeldelene i koden

- `process.argv[2]` henter argumentet du skriver etter skriptnavnet i terminalen (for eksempel `demo-app`).
- `collectFiles()` går gjennom mappen med undermapper, hopper over systemmapper som `node_modules`, `.git` og `.agents`, og samler kun `.md`, `.html` og `.txt` filer.
- `inCodeBlock` og `proseLine` skrur av sjekken inne i kodeblokker og enkle backticks i Markdown slik at kodeeksempler ikke gir falsk alarm.
- `process.exit(1)` er selve motoren i automatisering. Når et skript avslutter med `1`, vet både en KI agent og en byggeserver med en gang at noe må rettes. Exit kode `0` betyr grønt lys.

## Steg 4. Test skriptet mot demo-app

Kjør skriptet ditt mot øvingsprosjektet `demo-app/`.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Fordi `demo-app/public/index.html` inneholder tre bevisste språkfeil fra start, skal du få nøyaktig tre treff i terminalen.

```text
...\demo-app\public\index.html:10 [Kolon i overskrift] <h1>Status: Mine oppgaver</h1>
...\demo-app\public\index.html:11 [Inneholder tankestrek] <p>En enkel demo — laget for å teste skriptsjekker i workshopen.</p>
...\demo-app\public\index.html:12 [Inneholder midtpunkt] <p>Frontend · Backend · Test</p>

Fant 3 regelbrudd.
```

## Steg 5. Rett feilene og lagre utgangspunktet i Git

Åpne `demo-app/public/index.html` og rett de tre linjene til ren, naturlig tekst.

```html
<h1>Mine oppgaver</h1>
<p>En enkel demo laget for å teste skriptsjekker i workshopen.</p>
<p>Frontend, backend og test</p>
```

Kjør kommandoen på nytt for å bekrefte at sjekken passerer.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Nå skal terminalen svare med rent resultat.

```text
OK. Sjekket 2 filer uten funn.
```

Commit den rettede HTML filen til din egen fork med en gang. Da unngår du at disse tre linjene blander seg inn i `git diff` når vi bygger sikkerhetskontrollen i Lab 4, eller skaper støy når vi kobler på GitHub Actions og hooks i Modul 4.

```bash
git add demo-app/public/index.html
git commit -m "Rett språkfeil i demo-app"
```

## Prøv selv på nettsiden din fra Modul 1

Fordi `check-copy.mjs` ikke inneholder et eneste ord om `demo-app`, kan du peke det mot hvilken som helst mappe. Prøv å kjøre det mot nettsiden agenten din lagde i Modul 1.

```bash
node lab/skills/copy-guard/scripts/check-copy.mjs lab/my-website
```

Fikk du `OK` på første forsøk, eller fant skriptet en skjult tankestrek eller et kolon som slapp forbi den rene tekstregelen i `clean-ui`?

Nettopp dette samspillet er gull verdt når du etter hvert har flere ferdigheter i samme prosjekt. `clean-ui` styrer design, kort og lesbar tekst med skjønn underveis, mens `copy-guard` kommer inn til slutt som et mekanisk sikkerhetsnett. Men hva gjør vi når en feil *ikke* handler om tegnsetting, men om en glemt sikkerhetssjekk i serverkoden? Det løser vi med **Proof Agent** i neste leksjon.
