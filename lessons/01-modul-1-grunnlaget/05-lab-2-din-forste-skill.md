---
title: "Lab 2. Din første SKILL.md"
description: "Lag en ren, flyttbar SKILL.md uten skript som luker bort typiske KI uvaner som badges, tankestreker og pynt fra my-website."
order: 5
duration: "20 min"
kind: "lab"
---

## Fra arkitekturregler til gjenbrukbar kvalitet

I Lab 1 ga `AGENTS.md` deg ryddig filstruktur, men designet og teksten i `lab/my-website/` var fortsatt overlatt til språkmodellens standardvaner. Nå lager du din aller første flyttbare **Agent Skill** kalt `clean-ui` inne i `lab/skills/clean-ui/SKILL.md`. Den bruker ingen Node skript ennå, bare ren Markdown med en presis YAML blokk øverst.

Hensikten er å holde `lab/my-website/AGENTS.md` slank på ti linjer, samtidig som du får en gjenbrukbar kvalitetsferdighet du kan ta med deg til enhver nettside du bygger senere.

## Steg 1. Opprett mappen til ferdigheten

Kjør kommandoen for operativsystemet ditt fra roten av prosjektet (`agentic`).

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/skills/clean-ui
```

```bash
# Mac og Linux
mkdir -p lab/skills/clean-ui
```

## Steg 2. Skriv lab/skills/clean-ui/SKILL.md

Opprett filen `lab/skills/clean-ui/SKILL.md` og lim inn innholdet under.

```markdown
---
name: clean-ui
description: >-
  Fjerner typiske KI uvaner fra HTML, CSS og UI tekst. Bruk når du bygger
  eller rydder opp en nettside for å fjerne unødvendige badges, tankestreker,
  kortskygger og generisk fylltekst.
---

# clean-ui

Språkmodeller faller lett tilbake på de samme visuelle og språklige vanene
(små pyntemerker over overskrifter, tankestreker i brødtekst og tunge
kortskygger). Denne ferdigheten strammer inn både design og tekst.

## Regler for grensesnitt og CSS

- Fjern unødvendige badges, pill etiketter og små merkelapper over overskrifter
  og produktkort som bare gjentar åpenbar informasjon.
- Unngå tunge `box-shadow` effekter på kort. Bruk heller rolige overflater,
  tynne `1px` rammer og tydelig luft mellom elementer.
- Hold overskrifter rene uten titler med kolon (skriv `Mine produkter`
  fremfor `Oversikt: Mine produkter`).

## Regler for tekst

- Bruk aldri tankestreker (`—` eller `–`) eller midtpunkt (`·`) i synlig tekst.
  Bruk vanlige komma, punktum eller bindeord.
- Kutt overdreven reklametekst og fyllsetninger. Skriv kort og konkret hva
  produktet faktisk gjør.
```

Legg merke til to ting her. Ferdigheten nevner ikke `my-website` med et eneste ord, så den kan gjenbrukes på alle fremtidige prosjekter, og `description` øverst sier tydelig både *hva* den gjør og *når* den skal brukes.

## Steg 3. Bruk ferdigheten på nettsiden fra Lab 1

Åpne en ny chat i editoren med `agentic` som aktivt workspace og gi denne korte bestillingen.

> Bruk `lab/skills/clean-ui` til å gå gjennom og rydde opp HTML, CSS og tekst inne i `lab/my-website/`.

## Steg 4. Sammenlign før og etter

Åpne `lab/my-website/index.html` i nettleseren på nytt og sjekk endringene med `git diff` eller i editoren din.

1. Unødvendige badges, pyntetekst og tankestreker er borte, og kortene står roligere på siden.
2. `lab/my-website/AGENTS.md` er fortsatt like kort og ren som da du lagde den i Lab 1.

## Må du alltid nevne clean-ui manuelt

Hvis du sletter innholdet i `lab/my-website/` nå og bestiller en ny nettside uten å nevne `clean-ui`, vil agenten **ikke** bruke den av seg selv ennå. Det er fordi `lab/skills/` bare er vår egen øvingsmappe og ikke en mappe editoren skanner automatisk. I neste leksjon ser du nøyaktig hvor ferdigheter skal ligge for å bli oppdaget helt av seg selv, og hva som lønner seg mellom prosjektmapper og globale ferdigheter.
