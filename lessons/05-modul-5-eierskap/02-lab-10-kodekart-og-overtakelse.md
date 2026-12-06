---
title: "Lab 10. Kodekart og overtakelse"
description: "Legg en snubletråd i AGENTS.md, bygg ferdigheten architecture-trail, og test at den tier stille på småting og oppdaterer sikringsskapet ved arkitekturendringer."
order: 2
duration: "25 min"
kind: "lab"
---

## Hold oversikten levende uten ekstra papirarbeid

I denne siste labben bygger du sløyfen fra forrige leksjon inne i `demo-app/` og tester at den kun slår inn når selve arkitekturen endrer seg.

1. Ferdigheten `.agents/skills/architecture-trail/SKILL.md` som oppdaterer `docs/README.md` og `developerlog.md`.
2. En kort snubletråd på tre linjer i `demo-app/AGENTS.md` (fra Lab 8).
3. To tester på rad (først en vanlig tekstendring som skal la dokumentasjonen ligge i ro, og deretter en reell lagringsendring som skal oppdatere sikringsskapet).

> **Bytt workspace før du starter.** Åpne **`demo-app/` som eget workspace** i editoren (bytt fra `agentic` etter GitHub Actions i Lab 9), så både `AGENTS.md` og `.agents/` lastes automatisk.

## Steg 1. Opprett mappen til ferdigheten

Kjør kommandoen for operativsystemet ditt i terminalen inne i `demo-app/`.

```powershell
# Windows PowerShell
New-Item -ItemType Directory -Force .agents/skills/architecture-trail
```

```bash
# Mac og Linux
mkdir -p .agents/skills/architecture-trail
```

## Steg 2. Skriv ferdigheten architecture-trail

Opprett filen `.agents/skills/architecture-trail/SKILL.md` inne i `demo-app/` og lim inn innholdet under.

```markdown
---
name: architecture-trail
description: >-
  Oppdaterer passiv prosjektoversikt i docs/README.md (Ctrl+F kodekart) og
  developerlog.md (kompakt ADR tabell). Aktiver KUN når en endring berører
  sikkerhet, autentisering, datamodell, lagring eller ny kjernestruktur.
  Skal aldri kjøres ved vanlige UI endringer, tekstfikser eller små bugfikser.
---

# architecture-trail

Holder kursfortegnelsen i prosjektet oppdatert slik at en utvikler raskt kan
ta over koden manuelt senere, uten å legge lang dokumentasjon inn i AGENTS.md.

## 1. Oppdater kodekartet i docs/README.md

Opprett eller oppdater `docs/README.md` i prosjektet (hold hele filen under 50
linjer) med en tabell kalt `## Hvor i koden endrer jeg X?` med tre kolonner
(`Område`, `Fil`, `Sentrale funksjoner og søkeord (Ctrl+F)`).

## 2. Legg til en rad i developerlog.md

Opprett eller oppdater tabellen `## Sentrale arkitekturbeslutninger` i
`developerlog.md` i prosjektroten med tre kolonner (`#`, `Område`, `Beslutning
og begrunnelse`).

Skriv maks 2 til 3 setninger i raden som svarer på tre ting.
1. Hvorfor denne løsningen ble valgt.
2. Hvilke nøkkelfiler som eier logikken.
3. Hvilken fallgruve man må passe på ved manuell endring senere.
```

> **Tips.** Siden `SKILL.md` ikke inneholder prosjektnavn eller hardkodede stier, kan du også kopiere `architecture-trail` mappen rett over til `../lab/skills/` eller ditt eget globale skills bibliotek etterpå uten å endre en eneste linje.

## Steg 3. Legg inn snubletråden i AGENTS.md

Åpne `AGENTS.md` inne i `demo-app/` (som du opprettet i Lab 8), og legg til denne korte blokken nederst.

```markdown
## Arkitekturspor og dokumentasjon

- Kodekart og ADR ligger i `docs/README.md` og `developerlog.md` (les kun ved behov).
- Vanlige funksjoner, tekstendringer og små bugfikser skal IKKE dokumenteres.
- Hvis en endring berører sikkerhet, autentisering, datamodell, lagring eller kjernestruktur, kjør `.agents/skills/architecture-trail/SKILL.md` før du avslutter.
```

## Steg 4. Test at snubletråden tier stille på hverdagsendringer

Start en ny chat med **`demo-app/` som aktivt workspace** og be om en helt vanlig tekstendring.

> Endre overskriften `<h1>` i `public/index.html` til `Dagens oppgaver`.

Sjekk filutforskeren etterpå. Agenten skal kun ha endret `public/index.html` (og eventuelt kjørt `copy-guard`), uten å opprette verken `docs/` eller `developerlog.md`. Snubletråden ga null ekstra støy på en liten hverdagsoppgave.

## Steg 5. Test at sikringsskapet oppdateres ved arkitekturendring

Start en ny chat (fortsatt med `demo-app/` som workspace) og be om en endring som faktisk bytter ut hvordan appen lagrer data.

> Bytt ut den flyktige minnelisten `tasks` i `server.js` slik at oppgaver leses fra og lagres til en lokal fil `data/tasks.json` (opprett filen med startoppgavene hvis den mangler), og sørg for at `npm test` fortsatt består.

Fordi lagringsmodellen ble lagt om, slår snubletråden i `AGENTS.md` inn. Se over prosjektmappen når agenten er ferdig.

1. `docs/README.md` er opprettet med tabellen *Hvor i koden endrer jeg X?* og eksakte funksjonsnavn å søke opp med `Ctrl+F`.
2. `developerlog.md` har fått rad `#1` som forklarer hvorfor lokal JSON lagring ble valgt og hva man må passe på ved skriving til disk under tester.
3. Lot du `Stop` hooken fra Lab 8 stå på, sjekket den samtidig helt automatisk at begge de nye dokumentasjonsfilene er frie for tankestreker, midtpunkt og kolon i overskrifter før agenten fikk avslutte.

> **Merk.** Du ser kanskje ingen `data/tasks.json` i mappen før du starter serveren selv, fordi gode tester bruker en midlertidig testfil som ryddes opp etter kjøring. Kjør `npm start`, åpne `http://localhost:4000`, kryss av eller legg til en oppgave, og se at `data/tasks.json` nå ligger på disk og husker alt selv om du stopper og starter serveren på nytt!

## Steg 6. Ta tilbake tastaturet på 20 sekunder

Før du runder av den siste labben, kjenn på hvordan dette fungerer når du kommer tilbake til prosjektet tre uker senere og skal skrive kode selv.

1. Åpne `docs/README.md`, finn funksjonsnavnet for lagring i tabellen, og bruk `Ctrl+F` inne i `server.js` for å hoppe rett til riktig linje på fem sekunder.
2. Start deretter en **helt ny, tom chat** i `demo-app/` og send denne meldingen.

> Les `docs/README.md` og `developerlog.md` og gi meg en kort teknisk gjennomgang i fem punkter av hvordan lagring og sikkerhet henger sammen før jeg koder videre selv.

Se på svaret du får tilbake. På noen få sekunder har du full oversikt over filene, ansvarsdelingen og fallgruvene i kodebasen uten at agenten trengte å lese gjennom hele prosjektet. Det er slik det føles å beholde eierskapet til egen kode.

Lagre til slutt det ferdige oppsettet i Git (kjør fra `demo-app/`) slik at arbeidsmappen er helt ren før avslutningen og eventuelle egne prosjekter videre.

```bash
git add .
git commit -m "Fullfør Modul 5 kodekart og lagring i demo-app"
```
