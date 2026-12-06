---
title: "Den mentale modellen"
description: "Hvordan du unngår overfylte regelbøker på disk, og fordeler arbeidet rent mellom chat, AGENTS.md, skript og Agent Skills."
order: 1
duration: "5 min"
kind: "fagstoff"
---

## Unngå den overfylte regelboken

I oppstartsdelen så vi hvorfor regler i en lang chat drukner etter noen runder. Når utviklere først flytter reglene over på disk, går mange rett i neste felle og samler absolutt alt i en eneste enorm instruksjonsfil.

Legger du inn en fil på 500 linjer som lastes fast ved oppstart, må modellen lese alle 500 linjene på hver eneste melding, selv når du bare ber den flytte en knapp. Da får du den samme støyen som i en lang chat, der viktige arkitekturkrav drukner blant tretti små stilpreferanser.

## Tre verktøy med hver sin jobb

Derfor skiller erfarne utviklere tydelig mellom hva som skal ligge fast i minnet og hva som bare hentes frem ved behov.

| Verktøy | Når det lastes inn | Hva som hører hjemme her |
| :--- | :--- | :--- |
| **Chat** | Kun i samtalen du har åpen nå | Konkret bestilling for oppgaven du løser her og nå. Forsvinner når chatten lukkes. |
| **`AGENTS.md`** | Alltid ved oppstart i prosjektet | Kun de faste rammene i akkurat dette prosjektet (mappestruktur, arkitektur og testkommando). Hold den kort, under 50 til 80 linjer. |
| **Agent Skills (`SKILL.md`)** | Kun tittel og kort beskrivelse ved oppstart | Faste prosedyrer, sjekklister og skript som først åpnes når oppgaven faktisk treffer. |

## Fire spørsmål før du skriver en regel

1. Må agenten vite dette på **hver eneste oppgave** i dette prosjektet? Legg en kort linje i `AGENTS.md`.
2. Kan et verktøy sjekke det mekanisk med **ja eller nei**? Bruk et verktøy fremfor lange tekstforklaringer.
3. Er dette en fast prosedyre som **bare trengs for bestemte jobber**? Pakk den som en egen `SKILL.md` så den ikke stjeler plass til vanlig.
4. Er det bare en detalj i lokal kode (som `for...of` mot `.map()`)? Ikke skriv noen regel. Mindre detaljstyring gir renere problemløsning.

Før vi skriver vår egen `AGENTS.md` i Lab 1, tar vi en rask kikk på en ekte `AGENTS.md` som allerede ligger åpen i roten av dette prosjektet.
