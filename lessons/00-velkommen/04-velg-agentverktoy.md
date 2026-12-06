---
title: "Velg agentverktøy"
description: "Her er gratis verktøy du kan bruke gjennom hele workshopen uten å legge inn betalingskort."
order: 4
duration: "6 min"
kind: "fagstoff"
---

## Hva er egentlig en kodeagent

Hvis du bare har brukt ChatGPT eller Gemini i nettleseren før, er du vant til å kopiere kode frem og tilbake manuelt. En **kodeagent** sitter rett inne i kodeeditoren din. Den kan lese filene i prosjektet, kjøre terminalkommandoer (som `npm test`), foreslå endringer på tvers av flere filer og vente på at du godkjenner dem.

Fordi alt vi bygger i denne workshopen (`AGENTS.md`, `SKILL.md` og vanlige Node skript) er åpne tekstfiler, fungerer oppsettet likt uansett hvilket agentverktøy du velger.

## Gratis verktøy uten betalingskort

Du trenger ikke betale en krone eller legge inn bankkort for å gjennomføre hele denne workshopen. Her er en ærlig oversikt over alternativene.

| Verktøy | Gratis uten betalingskort | Hva du får | Passer best for |
| :--- | :--- | :--- | :--- |
| **Google Antigravity** | Ja (vanlig Google konto) | Egen editor med innebygd agent, filtilgang, terminal og ukentlig gratis kvote | Deg som vil rett i gang på to minutter med støtte for subagenter og `.agents/skills/` |
| **GitHub Copilot i VS Code** | Ja (GitHub Free eller **GitHub Student Pack**) | Innebygd chat og agentmodus rett i VS Code, utvidet kvote gratis for studenter | Deg som allerede bruker VS Code på Noroff og vil bruke e-posten fra skolen |
| **Cursor** | Ja (Hobby nivå) | VS Code basert editor med agentmodus og en begrenset gratis kvote | Deg som vil teste Cursor før du eventuelt betaler senere |
| **Claude Code** | Nei (krever betalt plan eller betalingskort for API) | Terminalbasert agent med sterk resonnering | Kun aktuelt hvis du allerede har et betalt abonnement |

Vil du senere eksperimentere med helt åpne utvidelser i VS Code (som **Cline** eller **Continue**), kan de også kobles mot gratis nøkler fra Google AI Studio eller lokale modeller via **Ollama**. For denne workshopen er likevel **Google Antigravity** eller **GitHub Copilot i VS Code** klart enklest.

## Slik setter du opp ett av de to enkleste gratisvalgene

### Valg A. Google Antigravity

1. Last ned **Google Antigravity** og logg inn med din vanlige Google konto (ingen betalingskort kreves).
2. Velg **Open Folder** og åpne mappen til din egen fork av `agentic`.
3. Du har nå både editor, terminal og agentpanel klare til bruk.

### Valg B. VS Code med GitHub Copilot Student

1. Gå til [education.github.com](https://education.github.com) og søk om **GitHub Student Developer Pack** med studentbeviset eller e-posten fra skolen (helt gratis og uten kort). Mens du venter på godkjenning fungerer også vanlig **GitHub Copilot Free**.
2. Åpne **VS Code**, gå til Extensions (`Ctrl + Shift + X` på Windows eller `Cmd + Shift + X` på Mac) og installer **GitHub Copilot** og **GitHub Copilot Chat**.
3. Logg inn med GitHub kontoen din nede til venstre i VS Code, åpne `agentic` mappen og bytt chatpanelet til **Agent** modus.

Når du har ett av disse verktøyene åpent med din egen fork av `agentic` som aktivt workspace, er du helt klar for Modul 1.
