---
title: "Hvor skal skills ligge"
description: "Test automatisk oppdagelse i praksis med .agents/skills/ i my-website, og lær forskjellen på lokale og globale ferdigheter."
order: 6
duration: "10 min"
kind: "lab"
---

## Hvorfor du måtte peke til lab/skills/ manuelt

I Lab 2 måtte du skrive `Bruk lab/skills/clean-ui` i chatten. Årsaken er enkel. Mappen `lab/skills/` er bare vår egen øvingsmappe i denne workshopen, ikke en standard sti som kodeeditoren skanner ved oppstart.

For at en kodeeditor som Antigravity eller VS Code med GitHub Copilot skal oppdage en ferdighet ved oppstart (uten at du nevner den i chatten og uten å lime den inn i `AGENTS.md`), må den ligge i `.agents/skills/` i roten av mappen du har åpent som workspace. Editorene skanner nemlig fra det åpne workspacet og oppover mot repo roten, aldri nedover i undermapper.

## Prøv det selv på my-website

La oss teste dette med en gang så du ser at både `AGENTS.md` og `clean-ui` slår inn helt av seg selv.

### Steg 1. Rydd my-website så bare AGENTS.md står igjen

Slett `index.html` og `css/` mappen inne i `lab/my-website/`, slik at kun `lab/my-website/AGENTS.md` ligger igjen.

### Steg 2. Kopier clean-ui inn i .agents/skills/

Kjør kommandoen for operativsystemet ditt fra roten av hovedprosjektet (`agentic`).

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/my-website/.agents/skills
Copy-Item -Recurse -Force lab/skills/clean-ui lab/my-website/.agents/skills/
```

```bash
# Mac og Linux
mkdir -p lab/my-website/.agents/skills
cp -r lab/skills/clean-ui lab/my-website/.agents/skills/
```

Nå ser `lab/my-website/` slik ut.

```text
my-website/
├── .agents/
│   └── skills/
│       └── clean-ui/
│           └── SKILL.md
└── AGENTS.md
```

### Steg 3. Åpne my-website som workspace og lag siden på nytt

> **Bytt workspace for denne testen.** Åpne mappen **`lab/my-website/` som eget workspace** i editoren (`File` og `Open Folder` på `lab/my-website`), slik at editoren leser `.agents/skills/` ved oppstart akkurat som i et vanlig frittstående prosjekt.

Start en ny chat og send denne bestillingen, helt uten å nevne mappenavn, `AGENTS.md` eller `clean-ui`.

> Lag en enkel produktside med header, introduksjon med to knapper, et rutenett med fire kort, et sidefelt og en footer.

Se hva som skjer. Ved oppstart leste editoren `name` og `description` fra `.agents/skills/clean-ui/SKILL.md`. Når den ser at du ber om en nettside, åpner den selv resten av `clean-ui/SKILL.md` sammen med `AGENTS.md` og bygger modulær CSS uten badges, tankestreker og pynt på første forsøk.

## Hvorfor ikke bare skrive en vanlig prompt

Etter en liten test som denne er det helt naturlig å tenke at en vanlig prompt i chatten hadde vært raskere.

### Kunne jeg ikke bare skrevet alt i en vanlig prompt

Jo, for en engangsnettside du lager på ti minutter og aldri rører igjen, er en vanlig prompt raskere. Poenget med `AGENTS.md` og `.agents/skills/` slår først inn så snart prosjektet varer lenger enn en kveld, eller når du samarbeider med andre. I en vanlig chat forsvinner rammene når fanen lukkes, slik at du må kopiere og lime inn en stadig lengre instruks på hver ny chat. Når rammene ligger i Git sammen med koden, kan du åpne en helt fersk samtale to uker senere og få samme resultat på en kort setning.

### Bruker ikke agenten kontekst på å lese filene uansett

Tenk at et ekte prosjekt har fem ferdigheter (design, sikkerhet, database, testing og deploy) på rundt 60 linjer hver, altså 300 linjer til sammen. Når du i en ny chat ber agenten skrive ren logikk, for eksempel en JavaScript funksjon for handlekurv og rabattkoder eller et nytt API endepunkt, åpner den **aldri** `clean-ui/SKILL.md`. Den leser bare de to linjene i `description`, ser at oppgaven ikke handler om design eller tekst, og hopper rett over hele filen. Du betaler kun kontekst for det ene verktøyet som trengs akkurat nå, aldri hele verktøyboden på en gang.

### Hvorfor ikke bare fortsette i samme chat så den husker alt

Fordi lange chatter er hovedgrunnen til at KI skrevet kode blir rotete. Alle gamle feilforsøk, avviste utkast og urelaterte filer blir med videre på hvert eneste svar. Hele styrken med `AGENTS.md` og `.agents/skills/` er at du kan **kaste chatten og starte en helt ren samtale for hver nye oppgave** med lav støy, uten å miste hukommelsen om hvordan prosjektet skal bygges.

## Prosjekt mot globalt og ditt eget skills bibliotek

Vil du heller at en ferdighet skal være tilgjengelig i **alle** prosjekter du åpner på maskinen, legger du den i editorens globale skills mappe under hjemmemappen din (`C:\Users\<brukernavn>\.gemini\config\skills\` på Windows, `~/.gemini/config/skills/` på Mac og Linux i Antigravity).

Globale ferdigheter har likevel en tydelig ulempe. Hver globale ferdighet laster sin `description` inn i alle samtaler på tvers av alle prosjekter, og en bred designferdighet kan slå inn ubedt i et prosjekt der du ikke ville ha den.

| Plassering | Fordel | Ulempe | Anbefalt bruk |
| :--- | :--- | :--- | :--- |
| **Per prosjekt (`.agents/skills/`)** | Null støy i andre prosjekter, og følger med i Git så medelever får samme oppsett | Må kopieres inn i prosjekter som trenger den | **Standardvalg.** Bruk for designregler, frontend, API arbeidsflyter og prosjektspesifikke sjekker |
| **Globalt (`~/.gemini/config/skills/`)** | Virker overalt uten oppsett per prosjekt | Spiser litt kontekst i alle prosjekter og kan aktiveres der den ikke hører hjemme | Hold deg til maks 2 til 4 helt generelle personlige ferdigheter du alltid vil ha |

For å slippe å lete etter ferdighetene dine senere, er det smart å samle dem i ett eget lite GitHub prosjekt (for eksempel `ditt-brukernavn/skills`). Når du starter et nytt skoleprosjekt eller kundeprosjekt, kopierer du bare inn de 1 til 2 mappene du faktisk trenger ned i `.agents/skills/`.

> **Før du går til Modul 2.** Åpne hovedmappen **`agentic` som aktivt workspace** igjen i editoren før du starter på Lab 3.
