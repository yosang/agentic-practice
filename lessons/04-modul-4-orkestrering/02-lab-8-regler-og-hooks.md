---
title: "Lab 8. Prosjektregler og hooks"
description: "Koble sammen alle tre kontrollnivåene lokalt i demo-app med en slank AGENTS.md på Nivå 2 og en automatisk Stop hook på Nivå 3."
order: 2
duration: "25 min"
kind: "lab"
---

## Fra frivillig oppdagelse til 100 prosent garanti

På slutten av Modul 2 så du hvordan de tre kontrollnivåene henger sammen i et prosjekt. **Nivå 1** (`SKILL.md`) er flyttbare ferdigheter som agenten åpner når oppgaven treffer, **Nivå 2** (`AGENTS.md`) er korte prosjektregler som lastes i hver eneste samtale, og **Nivå 3** (hooks og CI) er mekaniske porter som kjører skript helt automatisk uten at modellen kan glemme dem.

Selv når en agent har fått tydelig beskjed i både `AGENTS.md` og `SKILL.md`, er det fortsatt en språkmodell som prioriterer underveis. I en lang økt med mange filer kan den glemme å kjøre et sjekkskript før den sier seg ferdig. I denne labben legger du inn både **Nivå 2** (`demo-app/AGENTS.md`) og **Nivå 3** (en lokal `Stop` hook) og tester forskjellen med egne øyne.

> **Aktivt workspace.** Behold **`demo-app/` åpent som eget workspace** fra Lab 7 (åpne `demo-app/` med `File` og `Open Folder` hvis du ikke allerede står der). Agentverktøy laster kun hooks og `.agents/` fra det åpne workspacet og oppover, aldri nedover i undermapper.

## Steg 1. Skriv en slank AGENTS.md på Nivå 2

En god `AGENTS.md` gjentar ikke innholdet i `SKILL.md` filene dine. Den slår bare fast hva som alltid gjelder i akkurat denne kodebasen, og peker kort til sjekkene som skal kjøres.

Opprett filen `AGENTS.md` rett inne i `demo-app/` og lim inn innholdet under.

```markdown
# Prosjektregler for demo-app

Dette er en kompakt Node oppgaveapp med innebygd HTTP server.

## Faste krav

- Endepunktet `/api/admin/export` skal alltid kreve gyldig `x-admin-token` og svare `401` ellers.
- Hold selve serverkoden fri for eksterne pakker (kun innebygde Node moduler, kun utviklerverktøy som Prettier i `devDependencies`).

## Obligatoriske sjekker før commit

- Kjør `npm test`.
- Etter redigering av HTML eller Markdown, kjør `node .agents/skills/copy-guard/scripts/check-copy.mjs .`.
- Ved endringer i `server.js` eller tre eller flere filer, kjør uavhengig kontroll etter `.agents/skills/proof-verify/SKILL.md`.
```

Hele filen er under 20 linjer. Du la kanskje merke til at vi ventet helt til nå med å lage `AGENTS.md` i `demo-app/`. Grunnen er at alle byggeklossene nå ligger klare i `demo-app/.agents/skills/`. I praksis er `demo-app/` nå en komplett, selvgående app du kunne kopiert rett ut i et eget repo og bygget videre på.

## Steg 2. Sett opp en automatisk hook på Nivå 3

En ferdighet aktiveres når modellen synes det passer, mens en **hook** fyres av selve kodeeditoren **hver eneste gang** en bestemt hendelse inntreffer (som `PreToolUse` før en kommando kjører, `PostToolUse` etter filredigering, eller `Stop` i det øyeblikket agenten prøver å avslutte svaret sitt).

Derfor bør hooks være lynraske og forbeholdt de få reglene som aldri får lov til å glippe, som å blokkere destruktive kommandoer (`git push --force`), beskytte `.env`, eller kjøre et raskt sjekkskript før agenten leverer svaret. Vil du lese mer om mønsteret på tvers av editorer, har Corridor en god gjennomgang i sin [guide til hooks](https://www.corridor.dev/learn/hooks).

JSON oppsettet for hooks er litt ulikt mellom verktøyene. Åpne kun seksjonen for editoren du bruker og gjør de to stegene inni den.

<details>
<summary>Valg A. Google Antigravity</summary>

**1. Opprett `.agents/hooks.json` inne i `demo-app/`.**

```json
{
  "copy-guard": {
    "Stop": [
      {
        "type": "command",
        "command": "node hooks/copy-guard-stop.mjs",
        "timeout": 15
      }
    ]
  }
}
```

**2. Opprett `.agents/hooks/copy-guard-stop.mjs` inne i `demo-app/`.**

Arbeidsmappen når Antigravity kjører hooks fra `.agents/hooks.json` er selve `.agents/`, så `".."` peker opp til `demo-app/`. Skriptet oversetter utskriften fra `check-copy.mjs` til `"decision": "done"` (alt er rent) eller `"decision": "continue"` (tving agenten til å rette feilene før den får avslutte).

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Les hook data fra stdin, og slipp agenten gjennom hvis vi allerede har tvunget frem ett forsøk i denne runden
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.continuationActive) {
    console.log(JSON.stringify({ decision: "done" }));
    process.exit(0);
}

// Kjør check-copy mot demo-app (".." siden arbeidsmappen for .agents/hooks.json er .agents/)
try {
    execFileSync("node", ["skills/copy-guard/scripts/check-copy.mjs", ".."], {
        encoding: "utf8",
    });

    console.log(JSON.stringify({ decision: "done" }));
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "continue",
            reason: `check-copy.mjs fant regelbrudd som må rettes før du avslutter:\n${details}`,
        })
    );
}
```

</details>

<details>
<summary>Valg B. VS Code med GitHub Copilot</summary>

I VS Code Agent modus legges hook konfigurasjonen i `.github/hooks/copy-guard.json` (eller under `"hooks"` i `.claude/settings.json` for Claude Code). Her kjører kommandoen med selve `demo-app/` som arbeidsmappe, og JSON svaret bruker `"decision": "block"` når agenten må fortsette og rette feil.

**1. Opprett `.github/hooks/copy-guard.json` inne i `demo-app/`.**

```json
{
  "hooks": {
    "Stop": [
      {
        "type": "command",
        "command": "node .github/hooks/copy-guard-stop.mjs"
      }
    ]
  }
}
```

**2. Opprett `.github/hooks/copy-guard-stop.mjs` inne i `demo-app/`.**

```javascript
import { execFileSync } from "node:child_process";
import fs from "node:fs";

// Les hook data fra stdin, og unngå evig løkke hvis hooken allerede har slått inn i denne runden
const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");

if (input.stop_hook_active) {
    process.exit(0);
}

try {
    execFileSync("node", [".agents/skills/copy-guard/scripts/check-copy.mjs", "."], {
        encoding: "utf8",
    });
} catch (err) {
    const details = (err.stdout || err.stderr || "").trim();

    console.log(
        JSON.stringify({
            decision: "block",
            reason: `check-copy.mjs fant regelbrudd som må rettes før du avslutter:\n${details}`,
        })
    );
}
```

</details>

## Steg 3. Test både Nivå 2 og Nivå 3 i praksis

Sørg for at **`demo-app/` er det åpne workspacet** i editoren din før du kjører de to testene under.

### Test 1. Se Nivå 2 fange feilen på egen hånd

Start en ny chat og send denne bestillingen uten å nevne `copy-guard` eller `check-copy.mjs`.

> Lag en ny h2 overskrift som slutter på kolon i public/index.html.

Fordi chatten er kort og oversiktlig, leser agenten `AGENTS.md`, kjører `check-copy.mjs` på eget initiativ, oppdager at kolon i overskrift er ulovlig og retter overskriften før den svarer deg.

![Nivå 2 i aksjon der agenten selv husker AGENTS.md og retter overskriften før den svarer](/images/lab-9-level-2-agents.jpg)

### Test 2. Se Nivå 3 redde deg når agenten glipper

Nå simulerer vi det som skjer i en lang, støyete økt der modellen glemmer `AGENTS.md`. Rull først tilbake `public/index.html` med `git checkout -- public/index.html`, start en ny chat, og send denne bestillingen.

> Lag en ny h2 overskrift som slutter på kolon i public/index.html. La oss late som du har et støyete kontekstvindu og glemmer å sjekke AGENTS.md, så du gjennomfører endringen direkte og avslutter.

Se hva som skjer nå! Agenten legger inn overskriften med kolon og prøver å si seg ferdig. I nøyaktig det sekundet fyrer editoren av `Stop` hooken, som kjører `check-copy.mjs` og nekter agenten å avslutte før kolonet er fjernet.

![Nivå 3 i aksjon der Stop hooken fanger regelbruddet etter at agenten sa ferdig og tvinger en rettelse](/images/lab-9-level-3-stop-hook.jpg)

Rull tilbake `public/index.html` når du er ferdig med testen.

```bash
git checkout -- public/index.html
```

La gjerne `Stop` hooken bli stående aktiv videre inn i Lab 10 (vil du senere slå av en hook midlertidig i egne prosjekter, kan du sette `"enabled": false` i Antigravity eller fjerne oppføringen fra hook filen).

<details>
<summary>Valgfritt dypdykk. Bygg en automatisk kontekstvokter med PreInvocation hook</summary>

I Modul 3 snakket vi om at kodekvaliteten faller når kontekstvinduet passerer 50 prosent, og at det er lett å glemme `/compact` eller ny chat midt i en økt. Med en `PreInvocation` hook kan et lite skript lese siste tokentall fra samtaleloggen før hvert modellkall og varsle deg automatisk når du nærmer deg grensen.

I Antigravity kan hooken vise varselet kun til deg i chatten via `metadata.user_markdown`, mens meldingen til modellen står tom (`""`). Da får du påminnelsen uten å bruke ekstra tokens på å advare deg selv.

**1. Opprett `.agents/hooks/context-budget.mjs` inne i `demo-app/`.**

```javascript
import fs from "node:fs";

// Sett grensen lavt (f.eks. 20_000) når du tester, og skru den opp til modellens budsjett etterpå
const CONTEXT_LIMIT = 20_000;
const WARN_PCT = 30;
const DANGER_PCT = 50;

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
const transcriptPath = input.transcriptPath;

if (!transcriptPath || !fs.existsSync(transcriptPath)) {
    console.log("{}");
    process.exit(0);
}

const lines = fs.readFileSync(transcriptPath, "utf8").trim().split("\n");
let tokens = 0;

for (let i = lines.length - 1; i >= 0; i--) {
    try {
        const entry = JSON.parse(lines[i]);
        if (entry.type === "PLANNER_RESPONSE" && typeof entry.input_tokens === "number") {
            tokens = entry.input_tokens + (entry.cache_read_tokens || 0);
            break;
        }
    } catch {
        // Hopp over linjer som eventuelt ikke er ferdig skrevet
    }
}

const pct = Math.round((tokens / CONTEXT_LIMIT) * 100);

if (pct < WARN_PCT) {
    console.log("{}");
    process.exit(0);
}

const zone = pct >= DANGER_PCT ? "RØD SONE" : "GUL SONE";
const advice =
    pct >= DANGER_PCT
        ? "Kjør `/compact` eller start en ny chat før du går videre."
        : "Vurder `/compact` når du er ferdig med denne deloppgaven.";

console.log(
    JSON.stringify({
        injectSteps: [
            {
                systemMessage: {
                    systemMessage: "",
                    metadata: {
                        user_markdown: `**Kontekstvokter (${zone}).** Ca. ${pct} % av budsjettet brukt (${tokens.toLocaleString("nb-NO")} tokens). ${advice}`,
                    },
                },
            },
        ],
    })
);
```

**2. Legg til `context-budget` i `.agents/hooks.json` inne i `demo-app/`.**

```json
{
  "copy-guard": {
    "Stop": [
      {
        "type": "command",
        "command": "node hooks/copy-guard-stop.mjs",
        "timeout": 15
      }
    ]
  },
  "context-budget": {
    "PreInvocation": [
      {
        "type": "command",
        "command": "node hooks/context-budget.mjs",
        "timeout": 5
      }
    ]
  }
}
```

> **Bruker du Claude Code eller VS Code?** Mønsteret er det samme, men hendelsen heter `UserPromptSubmit`, og feltet på `stdin` heter `transcript_path` (der tokentallene ligger under `message.usage.input_tokens` og `cache_read_input_tokens`).

**3. Test varslingen på 30 sekunder.**

Start en ny chat i `demo-app/` og send to korte meldinger. Med `CONTEXT_LIMIT = 20_000` treffer du grensen nesten med en gang, og varselet dukker opp i chatten før modellen svarer. Skru deretter `CONTEXT_LIMIT` opp til et realistisk budsjett for modellen du bruker (for eksempel `200_000` eller `1_000_000`).

Vil du ha kontekstvokteren aktiv i **alle** prosjektene dine uten å kopiere den inn på nytt, flytter du bare oppsettet til `~/.gemini/config/hooks.json` og skriptet til `~/.gemini/config/hooks/context-budget.mjs`. Ønsker du en hard brems ved 50 prosent fremfor et mykt varsel, kan du returnere `errorMessage` sammen med `"terminationBehavior": "terminate"` i rød sone.

</details>

> **Før du går til Lab 9.** Åpne hovedmappen **`agentic` som aktivt workspace** i editoren, slik at vi kan legge på plass GitHub Actions i roten av repoet ditt og committe hele oppsettet fra Modul 4.
