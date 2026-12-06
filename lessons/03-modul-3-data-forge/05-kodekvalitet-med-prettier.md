---
title: "Formatering med Prettier"
description: "Koble Prettier inn som dev verktøy i manifestet og Fase 3 av feature-slice, og test forskjellen ved å bygge et nytt DELETE endepunkt i en fersk chat."
order: 5
duration: "20 min"
kind: "lab"
---

## Slutt å håndformatere KI skrevet kode

Når en `feature-slice` er ferdig, går du alltid inn for å lese koden med egne øyne. Da ser du fort at språkmodeller ofte leverer tettpakket kode med ujevnt innrykk og manglende luft mellom logiske blokker.

Ikke bruk verdifull plass i `AGENTS.md` eller `SKILL.md` på å mase om mellomrom og semikolon. Innrykk er mekanisk presisjon som hører hjemme i et eget verktøy. Her legger vi inn **Prettier** som et rent utviklerverktøy (`devDependency`, så selve serveren fortsatt kjører helt uten eksterne pakker), kobler det inn i manifestet og Fase 3 av `feature-slice`, og ser forskjellen på en ny funksjon.

> **Aktivt workspace.** Jobb fortsatt fra rotmappen `agentic`.

## Steg 1. Installer Prettier som dev verktøy i demo-app

Kjør disse to kommandoene i terminalen.

```bash
cd demo-app
npm install --save-dev prettier
```

## Steg 2. Opprett demo-app/.prettierrc

Opprett filen `demo-app/.prettierrc` og lim inn oppsettet under.

```json
{
  "tabWidth": 4,
  "semi": true,
  "singleQuote": false,
  "printWidth": 100
}
```

## Steg 3. Legg til format kommando i demo-app/package.json

Oppdater `scripts` blokken i `demo-app/package.json` slik at den ser slik ut.

```json
"scripts": {
  "start": "node server.js",
  "test": "node test.mjs",
  "format": "prettier --write ."
}
```

Test kommandoen inne i `demo-app/`, og gå deretter tilbake til rotmappen.

```bash
npm run format
cd ..
```

Du ser med en gang at Prettier rydder opp eksisterende filer med fast 4 mellomroms innrykk på under et tidels sekund.

```text
> workshop-demo-app@1.0.0 format
> prettier --write .

.prettierrc 57ms
package-lock.json 4ms
package.json 2ms
public/index.html 64ms
README.md 47ms
server.js 57ms
test.mjs 23ms
```

## Steg 4. La project-init oppdage format kommandoen

Åpne `lab/skills/project-init/scripts/discover.mjs` og legg til `format` linjen under `commands`.

```javascript
    commands: {
        dev: scripts.dev ? "npm run dev" : null,
        build: scripts.build ? "npm run build" : null,
        format: scripts.format ? "npm run format" : null,
        test: scripts.test ? "npm test" : null,
        typecheck: scripts.typecheck ? "npm run typecheck" : null,
        lint: scripts.lint ? "npm run lint" : null,
    },
```

Fordi `feature-slice/SKILL.md` sjekker om `package.json` eller `discover.mjs` er nyere enn manifestfilen, vil agenten selv oppdatere `demo-app.manifest.json` neste gang vi kjører den i Steg 6.

## Steg 5. Koble formatering inn i Fase 3 og struktur inn i Fase 2

Oppdater punkt 1 i `lab/skills/feature-slice/references/phase-3-verify.md` slik at Fase 3 alltid formaterer koden før testene kjøres.

```markdown
1. Kjør alle tilgjengelige kommandoer fra `manifest.commands` i rekkefølgen
   `format`, `test`, `typecheck`, `lint`, `build`. Hopp kun over kommandoer
   som er `null`.
```

Legg deretter til ett nytt punkt 5 nederst i `lab/skills/feature-slice/references/phase-2-build.md` for de to tingene Prettier *ikke* kan tenke ut selv.

```markdown
5. Legg til en kort JSDoc kommentar over nye hjelpefunksjoner og tomme linjer
   mellom logiske steg så koden er lett å skumlese ved manuell gjennomgang.
```

## Steg 6. Test forskjellen med et nytt DELETE endepunkt

Nå bruker du både det oppgraderte `feature-slice` oppsettet og vanen fra forrige leksjon om å starte en **helt ny chat** for hver nye funksjon.

Åpne en ny chat med `agentic` som aktivt workspace og send denne bestillingen.

> Bruk `lab/skills/feature-slice` til å legge til et `DELETE /api/tasks/:id` endepunkt i `demo-app/server.js` som sletter oppgaven med gitt `id` og returnerer `204 No Content`, samt `404` hvis oppgaven ikke finnes.

Se hva som skjer i denne runden sammenlignet med Lab 6.

1. Agenten oppdager at `demo-app.manifest.json` er eldre enn `package.json` og `discover.mjs`, og kjører `discover.mjs` på nytt slik at `"format": "npm run format"` kommer med i manifestet før den skriver planen.

![Agenten oppdager at manifestet er utdatert, oppdaterer det selv med npm run format og stopper ved Fase 1](/images/manifest-auto-refresh.jpg)

2. Siden du startet i en fersk chat, stopper agenten pent etter Fase 1 og venter på godkjenning.
3. Etter godkjenning bygger den `DELETE /api/tasks/:id` med luft og kommentarer mellom stegene, og kjører både `npm run format` og `npm test` i Fase 3.

Åpne `demo-app/server.js` etterpå. Koden er ferdig formatert, lettlest og testet uten at du har brukt en eneste kalori på innrykk. I siste leksjon i Modul 3 flytter vi `project-init` og `feature-slice` inn i `demo-app/.agents/skills/` så hele denne byggeflyten skjer av seg selv.
