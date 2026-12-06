---
title: "Manuell verifisering"
description: "Hvorfor grønne agenttester ikke er nok, hvordan du tester endepunktet selv i Postman, og når en agent hopper over Fase 1."
order: 4
duration: "15 min"
kind: "lab"
---

## Hvorfor grønne tester ikke er hele sannheten

Etter Lab 6 svarer `npm test` med grønt lys. Likevel er det en viktig begrensning du alltid må huske når en KI agent skriver både koden og testene. Agenten tester kun det du ba om i bestillingen, aldri det du glemte å nevne.

Derfor avslutter du alltid en ny funksjon med å faktisk bruke appen selv som et menneske.

## Steg 1. Test den kjørende serveren i Postman

Start `demo-app` lokalt.

```bash
cd demo-app
npm start
```

Åpne Postman (eller et annet API verktøy som Thunder Client eller Bruno) og test tre konkrete kall mot `http://localhost:4000/api/tasks`.

<details>
  <summary>Har du ikke Postman installert? Kjør de tre testene rett i en ny terminal</summary>
  <p>Bruk <code>curl.exe</code> i stedet for <code>curl</code> hvis du sitter i Windows PowerShell.</p>
  <pre><code># 1. Skrivefeil i nøkkelen (skal gi 400 Bad Request)
curl -i -X POST http://localhost:4000/api/tasks -H "Content-Type: application/json" -d "{\"tile\":\"min nye oppgave\"}"

# 2. Gyldig oppgave (skal gi 201 Created)
curl -i -X POST http://localhost:4000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"min nye oppgave\"}"

# 3. Kjør kall nummer 2 en gang til og hent listen
curl http://localhost:4000/api/tasks</code></pre>
</details>

1. Send en bevisst skrivefeil i nøkkelen (`tile` fremfor `title`) som en `POST` forespørsel.

```json
{
  "tile": "min nye oppgave"
}
```

Serveren skal avvise kallet med `400 Bad Request`.

2. Send en gyldig `POST` forespørsel med riktig felt.

```json
{
  "title": "min nye oppgave"
}
```

Serveren skal svare `201 Created` med den nye oppgaven.

3. Send nøyaktig den samme `POST` forespørselen en gang til, og hent deretter listen med `GET http://localhost:4000/api/tasks`.

Nå oppdager du noe de automatiske testene aldri fanget opp. Serveren lar deg opprette flere oppgaver med helt identisk tittel.

## Steg 2. Hva som skjer når du ber agenten fikse et spesialtilfelle

Be nå agenten i den **samme chatten** om å hindre duplikate oppgavetitler. Her skjer det noe svært lærerikt.

Agenten hopper ofte rett forbi en ny Fase 1 plan, legger inn `409 Conflict` i `server.js`, legger til en ny test i `test.mjs` og kjører `npm test`.

![Agenten legger til duplikatsjekk med 409 Conflict og test uten ny Fase 1 godkjenning](/images/feature-slice-followup.jpg)

Det er to konkrete grunner til at agenten hoppet over Fase 1 her.

For det første befant du deg i den samme samtalen der Fase 1 allerede var godkjent for `POST /api/tasks`. Modellen tolket en 20 linjers duplikatsjekk som en liten justering på oppgaven dere allerede holdt på med, ikke en ny funksjon.

For det andre er setningen `STOPP og vent på at brukeren godkjenner planen` inne i `phase-1-plan.md` fortsatt bare myk tekst. Modellen følger den nesten alltid når du starter en ny oppgave og peker på ferdigheten, men tar ofte snarveier på oppfølgingsspørsmål senere i samme chat. Det er nettopp derfor **Modul 4 (Lab 7)** innfører en mekanisk fasesjekk med tilstandsfil på disk.

## Tommelfingerregelen erfarne utviklere bruker

At agenten hoppet over en tung planleggingsrunde for en 20 linjers fiks med ny test er ikke nødvendigvis feil i hverdagen. Det viktige er å vite når du krever full fasekontroll og når du slipper den løs.

| Situasjon | Anbefalt arbeidsmåte |
| :--- | :--- |
| Ny funksjon, nytt endepunkt eller endring over flere filer | Start en helt ny chat (holder kontekstvinduet under 30 prosent) og kall `feature-slice` så Fase 1 alltid stopper for godkjenning |
| Lite edge case eller justering på funksjonen du nettopp bygget | Helt greit at agenten retter direkte og kjører `npm test` i samme chat, så lenge `proof-verify` kontrollerer hele diffen før commit |

Stopp serveren med `Ctrl + C` (og gå tilbake til rotmappen med `cd ..` hvis du står i `demo-app/`) når du har bekreftet at duplikater nå gir `409 Conflict`.
