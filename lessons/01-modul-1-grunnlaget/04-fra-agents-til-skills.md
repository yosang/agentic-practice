---
title: "Fra AGENTS.md til SKILL.md"
description: "Hvorfor vi ikke legger alle regler om språk og design inn i AGENTS.md, og hvordan en SKILL.md mappe er bygget opp med gradvis innlasting."
order: 4
duration: "7 min"
kind: "fagstoff"
---

## Når AGENTS.md alene ikke strekker til

I Lab 1 fungerte `AGENTS.md` utmerket fordi reglene var korte og låste selve arkitekturen i `lab/my-website/`. Men hvis du åpner nettsiden agenten nettopp bygget og ser nøye etter, vil du ofte legge merke til typiske KI uvaner. Språkmodeller elsker å strø rundt seg med små badges over overskrifter, tankestreker (`—`) i løpende tekst, tunge skygger på kort og generisk reklametekst.

Fristelsen er å lime tretti nye punkter om design og språk rett inn i `AGENTS.md`. Gjør du det, er du tilbake i fellen fra leksjon 1 der hele kontekstvinduet fylles opp av stilregler på hver eneste melding. I tillegg må du kopiere de samme reglene manuelt inn i neste prosjekt.

## Slik er en Agent Skill bygget opp

Løsningen er å flytte gjenbrukbare sjekklister, designkrav og arbeidsflyter ut i egne mapper kalt **Agent Skills**. En slik mappe består av en `SKILL.md` fil og eventuelt to undermapper kalt `references/` og `scripts/`.

```text
min-ferdighet/
├── SKILL.md          # Kort hovedfil med YAML øverst og tydelige regler
├── references/       # Ekstra sjekklister eller maler som kun leses ved behov
└── scripts/          # Små skript i Node eller Bash som gjør eksakte sjekker
```

## Innlasting i tre steg

Denne måten å laste informasjon på kalles gradvis innlasting, på engelsk *progressive disclosure*. Agenten leser mappen i tre tydelige steg slik at kontekstvinduet holdes rent.

| Steg | Hva agenten leser | Hvorfor det sparer kontekst |
| :--- | :--- | :--- |
| Ved oppstart | Kun `name` og `description` øverst i `SKILL.md` | Koster bare 20 til 40 ord per ferdighet |
| Når oppgaven treffer | Resten av selve `SKILL.md` (helst under 100 til 150 linjer) | Lastes bare når du faktisk ber om den typen jobb |
| Under utførelse | Kun den ene filen i `references/` eller det ene skriptet i `scripts/` som trengs | Tunge tabeller og sjekker holdes helt ute av minnet ellers |

Tenk på mappen som en verktøykasse der `name` og `description` er merkelappen utenpå kassen som avgjør om agenten i det hele tatt åpner den. Formatet følger den åpne standarden på [agentskills.io](https://agentskills.io), slik at den samme mappen fungerer på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor (*Build once, run on any agent*).

I neste leksjon bygger du din aller første `SKILL.md` (helt uten Node kode eller skript ennå) for å luke bort typiske KI uvaner fra nettsiden du lagde i Lab 1.
