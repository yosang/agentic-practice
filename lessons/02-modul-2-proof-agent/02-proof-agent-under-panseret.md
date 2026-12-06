---
title: "Proof Agent under panseret"
description: "Hvorfor en agent aldri bør godkjenne sitt eget arbeid, og hvordan en uavhengig kontrollagent fanger feil i logikk og sikkerhet som vanlige skript ikke ser."
order: 2
duration: "10 min"
kind: "fagstoff"
---

## Der vanlige skript stopper, og egenkontroll svikter

I Lab 3 så du hvor treffsikkert et lite Node skript er på faste mønstre som tankestreker og kolon. Men et vanlig skript kan ikke forstå forretningslogikk eller sikkerhet. Det ser ikke forskjell på en trygg API rute og en rute der tilgangssjekken ved et uhell ble fjernet.

Samtidig fungerer det dårlig å be den *samme* KI agenten som skrev koden om å dobbeltsjekke seg selv. Hvis agenten nettopp har skrevet 80 linjer kode og du spør i neste melding om alt er trygt og riktig, svarer den nesten alltid ja. Hele chathistorikken er jo full av agentens egne argumenter for hvorfor løsningen var god, så den ender opp med å vurdere sin egen forklaring i stedet for selve koden.

Mønsteret **Proof Agent** (utviklet av Andrea Griffiths hos GitHub) løser dette med en enkel hovedregel. Agenten som utfører arbeidet og agenten som kontrollerer arbeidet skal alltid være to helt adskilte økter.

## De tre delene i Proof Agent

For at uavhengig kontroll skal være rask nok til å brukes i hverdagen, holdes oppsettet til tre små byggeklosser.

1. **En liten regelfil per prosjekt** (for eksempel `proof.json`, eller `proof.yaml` i større oppsett) som styrer når kontrollen skal slå inn. Typiske terskler er tre eller flere endrede filer, eller enhver endring i følsomme stier som `server.js`, `auth`, `.env` eller `Dockerfile`.
2. **Et skript som henter rå `git diff` rett fra disken** og bygger en nøytral kontrollpakke. Pakken inneholder *kun* endrede filnavn, prosjektets kritiske regler og selve diffen. Arbeideragentens oppsummering og forklaringer slippes aldri med.
3. **En fersk kontrollagent** (en separat subagent eller en helt ny chat uten historikk) som kun får se den opprinnelige bestillingen og kontrollpakken, og må svare med en av tre faste dommer.

## De tre lovlige dommene

| Dom | Hva dommen betyr | Neste steg |
| :--- | :--- | :--- |
| `PASS` | Alle krav i bestillingen og regelfilen er oppfylt og bevist med eksakte linjer i diffen | Trygt å committe |
| `FAIL` | Minst en feil, sikkerhetsmangel eller uønsket bieffekt ble funnet, oppgitt med filnavn, linje og konkret konsekvens | Rettes av arbeideragenten og kontrolleres på nytt (maks tre forsøk) |
| `PARTIAL` | Koden ser riktig ut statisk i diffen, men kjørende tester, database eller nettverkskall ble ikke bekreftet | Utvikleren får en ærlig liste over hva som ikke er testet og tar avgjørelsen selv |

Etter en stund med egne agenter og faste rammer som beskyttet mot slurv, la jeg merke til et nytt mønster. Uansett hvor mange ganger jeg ba en agent lete etter feil eller sikkerhetshull, fant den alltid noe som tilsynelatende måtte fikses, selv i helt ren kode. Språkmodeller har nemlig en sterk trang til å være til nytte og finne et eller annet når de blir bedt om å lete, så kontrollagenten må få klar beskjed om at `PASS` uten funn er et helt gyldig svar.

## Et konkret eksempel i demo-app

Åpne `demo-app/server.js` og se på ruten `/api/admin/export` rundt linje 22 til 33. Den sjekker headeren `x-admin-token` mot `process.env.ADMIN_TOKEN` og returnerer `401` hvis den mangler eller ikke stemmer.

Hvis en arbeideragent rydder i `server.js` og ved et uhell kommenterer ut `return` etter `401` eller fjerner hele tokensjekken, starter serveren fortsatt uten feilmeldinger. En uavhengig kontrollagent som kun leser rå `git diff` opp mot sikkerhetsreglene i `proof.json` vil derimot flagge dette som `FAIL` med eksakt linjenummer før koden noen gang når GitHub.

I neste lab bygger du din egen gjenbrukbare `proof-verify` ferdighet og tester nettopp dette sikkerhetshullet i praksis.
