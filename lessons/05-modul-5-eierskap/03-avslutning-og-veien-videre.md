---
title: "Avslutning og veien videre"
description: "Oppsummering av hele kjeden du har bygget gjennom fem moduler, hvordan du tar den med inn i hverdagen, og hvordan du kan bidra videre."
order: 3
duration: "8 min"
kind: "fagstoff"
---

## Gratulerer, du er i mål

Du har jobbet deg gjennom alle fem modulene og ti praktiske labber, fra din aller første `AGENTS.md` til en komplett, selvgående utviklingsflyt med faser, tilstandsfil, uavhengig kontroll, hooks, CI og passivt kodekart.

## Hele kjeden du har bygget

I stedet for løse tips i en chat har du nå satt sammen en hel arkitektur der hver del har en tydelig jobb.

| Del i kjeden | Hvor den bor | Hva den gjør for deg |
| :--- | :--- | :--- |
| **Faste prosjektregler (Nivå 2)** | `AGENTS.md` | Holder faste krav, testkommandoer og snubletråder synlige i hver chat uten å fylle kontekstvinduet |
| **Prosjektkart (Nivå 1)** | `project-init` og `project.manifest.json` | Skanner `package.json` og mappestruktur så agenten aldri gjetter kommandoer |
| **Faseinndelt bygging (Nivå 1)** | `feature-slice`, `.build-state/` og `verify-phase.mjs` | Tvinger frem godkjent plan i Fase 1, fokusert bygging i Fase 2 og mekanisk fasesjekk mellom økter |
| **Mekanisk kvalitetssjekk (Nivå 3)** | `copy-guard`, hooks og GitHub Actions | Fanger regelbrudd deterministisk med `exit 0` eller `1`, både lokalt via `Stop` hook og i CI |
| **Uavhengig kontroll (Nivå 1 og 2)** | `proof-verify`, `prepare-diff.mjs` og `proof.json` | Sender rå `git diff` til en blank kontrollagent uten chathistorikk som svarer `PASS`, `FAIL` eller `PARTIAL` |
| **Eierskap og overtakelse (Nivå 1 og 2)** | `architecture-trail`, `docs/README.md` og `developerlog.md` | Holder `Ctrl+F` kodekart og kompakte ADR beslutninger oppdatert kun ved reelle arkitekturendringer |

Sammen danner disse seks delene en lukket sløyfe der du beskriver hva brukeren trenger, godkjenner en kort plan, lar agenten bygge og teste innenfor faste rammer, lar en uavhengig kontrollagent og en hook vokte grensene, og sitter igjen med kode du selv forstår og eier.

## Hva du har lært under panseret

Bak alle filene og skriptene ligger fire enkle prinsipper som varer lenger enn både dagens modeller og dagens editorer.

1. **Kort kontekst slår lange prompter.** Gradvis innlasting (*progressive disclosure*) i `.agents/skills/` gjør at agenten kun laster det den faktisk trenger akkurat nå.
2. **La modeller bruke skjønn og la skript ta fakta.** Språkmodeller er sterke på problemløsning, men svake på å huske mekaniske regler i lange chatter. Små Node skript tar aldri feil.
3. **Bruk de tre kontrollnivåene bevisst.** **Nivå 1** (`SKILL.md`) for arbeidsflyter ved behov, **Nivå 2** (`AGENTS.md`) for faste prosjektregler, og **Nivå 3** (hooks og GitHub Actions) som siste sikkerhetsnett for det som aldri får lov til å glippe.
4. **Du eier koden.** En god arbeidsflyt lar deg beholde oversikten slik at du kan ta over tastaturet på 20 sekunder når det virkelig gjelder.

## Slik tar du dette i bruk i hverdagen

Du trenger ikke kopiere hele verktøykassen inn i hvert eneste nye prosjekt på dag en. Start lett og bygg på etter hvert som prosjektet vokser.

På **dag 1 i et nytt prosjekt** holder det å legge inn en kort `AGENTS.md` på under 20 linjer med testkommandoer og de viktigste sikkerhetsreglene, og ta med `feature-slice` og `architecture-trail` i `.agents/skills/`.

Når **prosjektet får flere filer eller medutviklere**, legger du til `proof-verify` med en enkel `proof.json` for de mest kritiske filene og setter opp en rask GitHub Actions sjekk på `push` og `pull_request`. Dukker det opp en feil som aldri har lov til å glippe, lager du et lite deterministisk skript og kobler det på som en hook eller CI port.

Når du skal **lage helt nye ferdigheter selv**, trenger du ikke starte med en tom fil og gjette alle regler på forhånd. Løs oppgaven en gang sammen med agenten i en vanlig chat og rett opp feilene underveis til resultatet sitter. Før du lukker samtalen, ber du agenten oppsummere det som fungerte og feilene dere rettet som en ny, slank `SKILL.md` i `.agents/skills/`.

Før du leverer en skoleoppgave, en eksamen eller en Pull Request på jobb, ta en enkel sjekk med lukket editor. Kan du forklare med egne ord hvorfor datamodellen, rammene og sikkerhetssjekken er bygget som de er, og skrive videre i filene uten hjelp? Hvis svaret er nei, har agenten tatt faglige valg du selv skulle tatt.

Vil du øve mer med en gang, kan du kopiere ut `demo-app/`, kjøre `git init` og bygge videre på den som ditt eget repo med nye funksjoner. Da får du kjent hele kjeden i fingrene på et ekte lite prosjekt.

## Spørsmål, tilbakemeldinger og bidrag

Denne workshopen er et levende, åpent kildekodeprosjekt, og tilbakemeldinger fra deg som har gått gjennom den gjør den bedre for alle som kommer etter.

- Har du spørsmål rundt noe i pensumet, fant en feil eller stusset over en forklaring, opprett gjerne en **Issue** på [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues).
- Har du forslag til forbedringer, flere eksempler eller rettelser du vil bidra med selv, er en **Pull Request** på [github.com/yosang/agentic](https://github.com/yosang/agentic) hjertelig velkommen.

<details>
<summary>Psst... kommet helt hit? Klikk her for et lite easter egg og en siste utfordring</summary>

Frem til nå har du fått prøvd deg på labber, enkel CSS bygging og en `demo-app` som er så håndterbar at en hvilken som helst agent kan bygge nye funksjoner på den i søvne. Men du har ennå ikke fått prøvd deg på en **ekte kodebase**!

En ekte kodebase er gjerne ferdig etablert fra før av. En eller flere utviklere har jobbet på den tidligere, den er gjennomtenkt på en bestemt måte, og når du først skal hive inn din aller første funksjon kan det virke ganske skummelt. Sånn var det med meg også da jeg bygget videre på bookingsystemet mitt, [Ember Booking](https://yosmel.no).

Så nå skal du få prøve deg selv. Jeg har et spesielt ønske til deg for selve kursportalen du sitter i akkurat nå. Jeg skulle gjerne hatt en funksjon der vi kan **åpne og lukke sidenavigasjonen** på desktop, slik at innholdet i kursportalen blir sentrert og helt fritt for distraksjoner når man leser. Kan du legge inn det?

Her er hvordan jeg anbefaler at du går frem så du kan være trygg på at agenten din ikke kødder det til underveis.

1. **Åpne `agentic` i eget workspace.** Åpne selve rotmappen av `agentic` forken din som eget workspace i editoren, og opprett en ny branch fra `main` (for eksempel `git checkout -b funksjon/skjul-sidemeny`).
2. **Sett opp `.agents/skills/` og arkitekturen din.** Har du labbene liggende fra før, gjør du dem om til en `.agents/skills/` mappe i roten av `agentic` og setter opp hele arkitekturen for agentisk utvikling som du har bygget gjennom kurset (inkludert manifest, fasesjekk og uavhengig kontroll).
3. **Bygg videre på eksisterende `AGENTS.md`.** I rotmappen ligger det allerede en `AGENTS.md` fil som er generert av Next.js. La den eksisterende blokken der ligge i fred, og legg til dine egne prosjektregler under for denne oppgaven (som å kjøre `npm run typecheck`, følge stilen i `app/globals.css` og bevare mobilmenyen). Merk at Next.js blokken inneholder tankestreker som `next dev` skriver tilbake automatisk, så hvis du tar med `copy-guard` eller `Stop` hooken her, må du enten peke skriptet mot bestemte mapper (som `lessons` og `docs`) eller la `check-copy.mjs` hoppe over `AGENTS.md`.
4. **Fyr løs og test manuelt.** Når alt er på plass og du føler deg trygg, ber du agenten din om å fyre løs funksjonaliteten. Kjør `npm install` (hvis du ikke har gjort det fra før) og `npm run dev`, åpne kursportalen lokalt på `http://localhost:3000` og test løsningen grundig selv i nettleseren.
5. **Send inn en Pull Request.** Når du er fornøyd, legger du kun til filene som tilhører selve funksjonen i commiten din (så øvelsene dine i `lab/` og `.agents/` ikke blir med) og sender en **Pull Request** til meg på [github.com/yosang/agentic](https://github.com/yosang/agentic). Så går jeg gjennom koden din før jeg merger den med `main`.

Lykke til!

</details>

Igjen, gratulerer med å ha kommet deg helt gjennom workshopen, og masse lykke til videre med utviklingen!
