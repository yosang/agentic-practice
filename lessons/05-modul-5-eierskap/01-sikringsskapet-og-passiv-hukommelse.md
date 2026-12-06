---
title: "Sikringsskapet"
description: "Slik løser du overtakelsesproblemet etter ukesvis med KI agenter ved å skille aktiv kontekst fra passiv lagring på disk."
order: 1
duration: "7 min"
kind: "fagstoff"
---

## Overtakelsesproblemet

Når du lar agenter bygge funksjoner over flere uker, oppstår et nytt problem den dagen du selv vil ta over tastaturet for å endre autentisering eller datamodell. Koden virker, men du husker ikke hvilke filer som eier logikken eller hvorfor en bestemt løsning ble valgt.

Tenk på en håndverker som pusser opp mens du er på jobb. Du trenger ikke en skriftlig rapport hver gang det skrus i en skrue eller byttes en lyspære. Det tar `git log` seg av. Hvis håndverkeren derimot flytter stoppekrana eller legger opp en ny hovedkurs, må kursfortegnelsen i **sikringsskapet** oppdateres før arbeidsdagen er over.

## Aktiv kontekst mot passiv lagring

Hele grepet ligger i å aldri blande det agenten må ha i hodet til enhver tid med oppslagsverket som ligger rolig i skuffen. Dette mønsteret er hentet direkte fra reelle prosjekter i drift, der kodebasen har vokst til titalls moduler uten at agenten eller utvikleren mister oversikten.

| Del | Fil i prosjektet | Rolle og kontekstkostnad |
| :--- | :--- | :--- |
| Snubletråden | `AGENTS.md` (3 til 4 linjer) | **Aktiv kontekst.** Koster nesten ingenting i hverdagen fordi agenten ignorerer den på 90 prosent av oppgavene, og kun reagerer ved endringer i sikkerhet, datamodell eller kjernestruktur. |
| Kodekartet | `docs/README.md` | **Passiv lagring (0 tokens til vanlig).** En kompakt tabell kalt *Hvor i koden endrer jeg X* med område, filsti og eksakte funksjonsnavn du kan søke opp med `Ctrl+F`. |
| Beslutningsloggen | `developerlog.md` | **Passiv lagring (0 tokens til vanlig).** En stram ADR tabell ([Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html)) med en rad per arkitekturvalg som forklarer *hvorfor* løsningen ble valgt og hvilke fallgruver som finnes. |

## Slik ser et ekte Ctrl+F kodekart ut

I stedet for lange tekstforklaringer som ingen gidder å lese, kobler `docs/README.md` hvert funksjonsområde rett til fil og eksakte søkeord.

| Område | Fil | Sentrale funksjoner og søkeord (`Ctrl+F`) |
| :--- | :--- | :--- |
| Databasetilkobling og migreringer | `src/db/schema.js` | `runInTransaction`, `runSafeMigration` |
| Tilgangskontroll og HTTP ruter | `server.js`, `src/middleware/auth.js` | `requireAuth`, `assertStaffAccess` |
| Sanntidsoppdatering og Web Push | `src/realtime/socket-push.js` | `broadcastStateRefresh`, `sendPushToUser` |

Når du åpner prosjektet igjen om en måned for å kode selv, bruker du 20 sekunder i `docs/README.md`, trykker `Ctrl+F` på funksjonsnavnet, og lander rett på riktig linje. I neste leksjon bygger du hele denne sløyfen praktisk i `demo-app`.
