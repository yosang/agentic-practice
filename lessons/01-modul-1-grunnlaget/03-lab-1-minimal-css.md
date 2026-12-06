---
title: "Lab 1. Din første AGENTS.md"
description: "Bruk en enkel AGENTS.md til å få agenten til å bygge modulær HTML og CSS med variabler og @import, rett fra frontendpensum."
order: 3
duration: "25 min"
kind: "lab"
---

## Hvorfor vi starter med ren HTML og CSS

Ber du en KI modell om å lage en nettside uten rammer, får du nesten alltid en lang fil full av inline stiler, en eneste diger CSS fil med hardkodede fargekoder, og unødvendig JavaScript bare for å åpne en mobilmeny.

På frontendstudiet lærer du derimot å bygge ryddig arkitektur helt uten rammeverk, der CSS er delt opp i gjenbrukbare småfiler med variabler og `@import`.

I denne første øvelsen skal du ikke skrive CSS selv. Du skal skrive en kort `AGENTS.md` som får en KI agent til å kode etter nøyaktig denne pensumstrukturen på første forsøk.

## Steg 1. Opprett øvingsmappen

Pass på at du har selve rotmappen `agentic` åpen som aktivt workspace i editoren din. Kjør kommandoen for operativsystemet ditt fra roten av prosjektet.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force lab/my-website
```

```bash
# Mac og Linux
mkdir -p lab/my-website
```

## Steg 2. Skriv reglene i lab/my-website/AGENTS.md

Opprett filen `lab/my-website/AGENTS.md` og lim inn innholdet under. Les gjennom punktene så du ser hvor konkrete og korte de er.

```markdown
# Regler for HTML og CSS i denne mappen

Bygg ren, semantisk HTML og modulær CSS uten JavaScript eller eksterne rammeverk.

## Arkitektur og struktur

- `index.html` skal kun lenke til `css/styles.css`. Ingen inline `style=""` attributter eller `<style>` blokker.
- `css/styles.css` skal kun inneholde `@import url(...)` linjer, ingen direkte CSS regler.
- Legg grunnmuren (`variables.css`, `reset.css` og `layout.css`) i `css/imports/`, og del opp komponenter i egne CSS filer under `css/`.
- Samle farger, avstander og avrunding som CSS variabler i `:root` i `variables.css` og bruk dem konsekvent.
- Skriv mobile first og responsiv CSS, inkludert en enkel navigasjon som fungerer på både mobil og desktop uten JavaScript.
```

Hele filen er på ti linjer. Legg merke til hva vi bevisst *ikke* skriver. Vi detaljstyrer verken variabelnavn, pikselverdier eller akkurat hvordan mobilmenyen kodes. Agenten får frihet til å løse detaljene selv innenfor de faste rammene.

## Steg 3. La agenten bygge nettsiden innenfor rammene

Pass på at du har øvingsprosjektet åpent som aktivt workspace i editoren din. Åpne en ny chat og gi denne korte bestillingen, helt uten å nevne `AGENTS.md`.

> Lag en enkel produktside inne i `lab/my-website/` med header, introduksjon med to knapper, et rutenett med fire kort, et sidefelt og en footer.

Legg merke til hva som skjer. Du trenger ikke minne agenten på `AGENTS.md`. Så snart den skal jobbe i `lab/my-website/`, oppdager den selv reglene som ligger i mappen og følger strukturen din, samtidig som den velger sine egne løsninger på detaljene innenfor rammene.

![Agenten finner AGENTS.md selv og bygger modulær CSS uten at du nevner regelfilen i bestillingen](/images/lab-1-agents-md-result.jpg)

## Steg 4. Sjekk resultatet i kode og nettleser

Når agenten er ferdig, gjør du to raske sjekker.

1. Åpne `lab/my-website/css/styles.css`. Bekreft at den *kun* inneholder `@import url(...)` linjer, at `variables.css`, `reset.css` og `layout.css` ligger ryddig under `css/imports/`, og at `index.html` har null inline CSS og null JavaScript.
2. Åpne `lab/my-website/index.html` direkte i nettleseren (dobbeltklikk på filen eller bruk Live Server), og gjør nettleservinduet smalt og bredt for å sjekke at layouten og navigasjonen fungerer responsivt.

Du har nå sett effekten av en presis `AGENTS.md` i praksis. I resten av Modul 1 ser vi hvor grensen går for `AGENTS.md`, og hvordan vi flytter gjenbrukbare regler for design og språk ut i vår første **Agent Skill** (`SKILL.md`).
