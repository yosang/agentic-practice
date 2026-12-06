---
title: "Sett opp ferdighetene i demo-app"
description: "Flytt copy-guard, proof-verify og proof.json inn i demo-app/.agents/skills/, test selvgående kontroll i demo-app, og lær de tre kontrollnivåene."
order: 4
duration: "12 min"
kind: "lab"
---

## Fra manuell terminalkommando til selvgående agentflyt

I Lab 3 og Lab 4 kjørte du `check-copy.mjs` og `prepare-diff.mjs` selv i terminalen for å se nøyaktig hvordan de fungerer. Nå bruker vi `.agents/skills/` grepet fra Modul 1 til å legge både `copy-guard` og `proof-verify` på plass inne i `demo-app/`, slik at agenten finner og kjører dem selv og ferdighetene ligger klare til resten av kurset.

## Steg 1. Kopier ferdighetene og regelfilen inn i demo-app

Kjør kommandoene for operativsystemet ditt fra rotmappen `agentic`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force demo-app/.agents/skills
Copy-Item -Recurse -Force lab/skills/copy-guard demo-app/.agents/skills/
Copy-Item -Recurse -Force lab/skills/proof-verify demo-app/.agents/skills/
Copy-Item -Force lab/manifests/demo-app.proof.json demo-app/proof.json
```

```bash
# Mac og Linux
mkdir -p demo-app/.agents/skills
cp -r lab/skills/copy-guard demo-app/.agents/skills/
cp -r lab/skills/proof-verify demo-app/.agents/skills/
cp lab/manifests/demo-app.proof.json demo-app/proof.json
```

## Steg 2. Oppdater skriptstiene i kopiene under demo-app

Når du åpner `demo-app/` som et eget prosjekt senere, skal ferdighetene peke til skriptene inne i `demo-app/.agents/skills/` fremfor `lab/`. Gjør to raske oppdateringer i kopiene du nettopp lagde.

1. Åpne `demo-app/.agents/skills/copy-guard/SKILL.md` og oppdater kommandoen under `## Kommando`.

```bash
node .agents/skills/copy-guard/scripts/check-copy.mjs <mappe-eller-fil>
```

2. Åpne `demo-app/.agents/skills/proof-verify/SKILL.md` og oppdater punkt 1 under `## Arbeidsflyt`.

```markdown
1. Kjør `node .agents/skills/proof-verify/scripts/prepare-diff.mjs . proof.json`
   inne i `demo-app/` for å hente rå `git diff` og prosjektets regler.
```

## Steg 3. Test at agenten oppdager og kjører kontrollen selv

Åpne `demo-app/server.js` og kommenter på nytt ut `// return;` inne i `if (!expectedToken || token !== expectedToken)` blokken på `/api/admin/export`. Lagre filen uten å committe.

> **Bytt workspace for denne testen.** Åpne nå mappen **`demo-app/` som eget workspace** i editoren (`File` og `Open Folder` på `demo-app`), slik at editoren laster `.agents/skills/` automatisk ved oppstart.

Start en **ny chat** og send kun denne ene setningen, uten å nevne verken `proof-verify`, `prepare-diff.mjs` eller `proof.json`.

> Ta en kontroll før jeg committer.

Se hva som skjer. Agenten oppdager selv `.agents/skills/proof-verify/SKILL.md`, kjører `prepare-diff.mjs` mot `git diff` og `proof.json`, starter en uavhengig kontrollagent uten chathistorikk (eller kjører kontrollsteget etter instruksen i VS Code), og avviser endringen med `FAIL` og eksakt linjenummer.

![Agenten kjører prepare-diff.mjs selv, starter uavhengig Proof Agent og returnerer FAIL på manglende return i server.js](/images/proof-agent-auto-fail.jpg)

![Kontrollagenten oppsummerer øvrige sjekker, uregistrerte filer i Git og anbefalt tiltak før commit](/images/proof-agent-auto-fail-2.png)

Rull tilbake testfeilen i `server.js` når du har bekreftet resultatet.

```bash
git checkout -- server.js
```

## De tre kontrollnivåene du velger mellom i prosjekter

Du har nå sett automatisk oppdagelse i praksis for både ren tekst (`clean-ui` i Modul 1) og skriptbasert kontroll (`copy-guard` og `proof-verify` her i Modul 2). Det eneste du fortsatt måtte huske selv var å be om kontrollen før commit.

Gjennom resten av kurset skiller vi mellom **tre kontrollnivåer** etter hvor strengt en regel må håndheves.

| Kontrollnivå | Hvor regelen bor | Hvordan den slår inn | Hvor i kurset |
| :--- | :--- | :--- | :--- |
| **Nivå 1. Oppdagelse ved behov** | `.agents/skills/<navn>/SKILL.md` | Agenten leser `description` og åpner ferdigheten når oppgaven passer | Modul 1 til Modul 3 (her er vi nå) |
| **Nivå 2. Faste prosjektregler** | `AGENTS.md` i prosjektroten | Lastes inn i hver eneste chat i prosjektet som faste påminnelser | Grunnlag i Modul 1, kobles på `demo-app` i Modul 4 (Lab 8) |
| **Nivå 3. Mekanisk tvang** | Automatiske hooks og GitHub Actions | Kjører skript helt automatisk ved filendring, stopp eller `git push` | Modul 4 (Lab 8 og Lab 9) |

> **Før du går til Modul 3.** Åpne hovedmappen **`agentic` som aktivt workspace** igjen i editoren, slik at du har tilgang til både `lab/` og `demo-app/` når vi bygger **Data Forge** i neste modul.
