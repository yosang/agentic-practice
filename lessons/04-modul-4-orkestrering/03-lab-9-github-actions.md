---
title: "Lab 9. GitHub Actions og gjenbruk"
description: "Kjør sjekkskriptene dine automatisk på Nivå 3 i GitHub Actions, og bruk en kort sjekkliste når du flytter ferdigheter til egne prosjekter."
order: 3
duration: "20 min"
kind: "lab"
---

## Hvorfor sjekkene også hører hjemme i GitHub Actions

En lokal ferdighet hjelper deg mens du sitter i editoren. Når du i tillegg legger de raske Node skriptene dine inn på **Nivå 3** i **GitHub Actions**, fanger du opp feil selv om noen på gruppa pusher raskt fra en annen maskin uten å ha satt opp agentferdighetene lokalt.

Du lurer kanskje på hvorfor man trenger vanlig CI når man kan koble KI agenter rett på pull requests i GitHub. Forskjellen handler om forutsigbarhet.

En GitHub Action er 100 prosent deterministisk fordi den kjører `npm test` og `check-copy.mjs` mekanisk med exit kode `0` eller `1`. Den hallusinerer ikke, koster null tokens, og kan settes som et ufravikelig krav før en branch får lov til å merges inn i `main`.

Samtidig er sjekken lik for hele teamet. Arbeidsflyten ligger i `.github/workflows/` og kjører likt for alle som pusher, uansett hvilken editor eller modell de bruker (eller om de skriver koden helt for hånd).

Her sjekker `check-copy.mjs` bare språk og overskrifter, men med nøyaktig samme oppskrift kan små Node skript i CI stoppe lekkede API nøkler, ødelagte lenker, for store bildefiler eller ulovlige importer før koden når `main`.

> **Aktivt workspace.** Jobb fra hovedmappen `agentic` slik at `.github/workflows/` havner helt i roten av Git repoet ditt.

## Steg 1. Legg til en rask arbeidsflyt i GitHub Actions

Opprett filen `.github/workflows/skills-check.yml` i roten av prosjektet og lim inn oppsettet under.

```yaml
name: Skills og kvalitetssjekk

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Hent kode
        uses: actions/checkout@v4

      - name: Sett opp Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Kjør tester i demo-app
        working-directory: demo-app
        run: npm test

      - name: Kjør språksjekk på demo-app
        run: node lab/skills/copy-guard/scripts/check-copy.mjs demo-app
```

Fordi både serverkoden i `demo-app` og `check-copy.mjs` kun bruker innebygde moduler i Node ved kjøring, trenger ikke CI jobben engang å bruke tid på `npm install`.

## Steg 2. Commit, push og sjekk Actions på GitHub

Lagre nå ferdighetene du har bygget i `lab/`, filterfunksjonen, `AGENTS.md` og hooks fra Lab 7 og Lab 8 i `demo-app/`, og den nye arbeidsflyten i `.github/`, og send alt opp til din egen fork på GitHub. (Mappen `.build-state/` ligger allerede i `.gitignore`, så midlertidige tilstandsfiler holdes automatisk utenfor.)

```bash
git add lab demo-app .github
git commit -m "Legg til ferdigheter, hooks og GitHub Actions sjekk"
git push
```

Åpne din egen fork på GitHub i nettleseren og klikk på **Actions** fanen øverst (trykk på den grønne bekreftelsesknappen hvis GitHub spør om å aktivere arbeidsflyter første gang i en fork). Der ser du **Skills og kvalitetssjekk** fullføre med grønn hake på noen få sekunder!

Jobber du kun lokalt uten egen fork på GitHub, holder selve `git commit` kommandoen over slik at `demo-app/` har et rent utgangspunkt før Modul 5.

## Sjekkliste før du gjenbruker en ferdighet i egne prosjekter

Mappene du nå har liggende i `demo-app/.agents/skills/` og `lab/skills/clean-ui` bruker allerede lokale `.agents/skills/` stier og kan kopieres rett inn i nye prosjekter. Se gjerne tilbake til [Hvor skal skills ligge](/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills) når du velger mellom prosjektmappe og global mappe.

Gå raskt gjennom disse fire spørsmålene før du deler eller flytter en ferdighet videre.

1. Inneholder `SKILL.md` null prosjektnavn, null hardkodede stier til `lab/` og null hemmeligheter?
2. Er hovedfilen `SKILL.md` kort (under 100 til 150 linjer) med detaljerte faser lagt i `references/`?
3. Sier `description` øverst tydelig både *hva* ferdigheten gjør og *når* den skal aktiveres?
4. Returnerer alle skript i `scripts/` exit kode `0` ved grønt lys og `1` ved regelbrudd?

Kan du svare ja på alle fire, har du bygget en ren, flyttbar Agent Skill. Dermed er hele orkestreringskjeden på plass både lokalt og i CI. I den femte og siste modulen løser vi hva som skjer når en agent har bygget kode i ukesvis og du selv skal ta over tastaturet uten å miste oversikten.
