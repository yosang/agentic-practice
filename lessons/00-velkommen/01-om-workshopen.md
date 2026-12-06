---
title: "Om workshopen"
description: "Hvem jeg er, hva vi skal bygge gjennom modulene, og hva du kan når du er ferdig."
order: 1
duration: "5 min"
kind: "fagstoff"
---

<div class="author-intro">
  <img src="/images/portrait.jpg" alt="Portrett av Yosmel Chiang" loading="eager" />
  <p>
    Jeg heter <strong>Yosmel</strong> og er fullstackutvikler utdannet ved Noroff. Du finner prosjektene mine på <a href="https://yosmel.no" target="_blank" rel="noreferrer">yosmel.no</a>, og på <a href="https://yosmel.no/ai" target="_blank" rel="noreferrer">yosmel.no/ai</a> kan du lese mer om hvordan jeg bruker KI i hverdagen.
  </p>
</div>

## Hva denne workshopen handler om

De fleste utviklere bruker KI gjennom løse enkeltprompter som forsvinner så snart chatten lukkes. Denne workshopen tar deg fra null til en praktisk, gjenbrukbar arkitektur for **Agent Skills** basert på prinsippene i GitHub sin guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), inkludert **Proof Agent** og **Data Forge**.

Alt er lagt opp som en praktisk fagskolemodul uten unødvendig teori. Du bygger alt steg for steg inne i `lab/` mappen og tester direkte mot det medfølgende øvingsprosjektet `demo-app/`, helt uten å risikere kode i dine egne prosjekter.

## Hva du kan når du er ferdig

Når du har jobbet deg gjennom de ti hovedlabbene og de praktiske mellomstegene, sitter du igjen med fem konkrete ferdigheter du kan ta med deg rett inn i egne prosjekter og studier.

1. Du kan bruke korte `AGENTS.md` filer og slanke `SKILL.md` mapper med gradvis innlasting som fungerer likt på tvers av Antigravity, GitHub Copilot, Claude Code og Cursor.
2. Du kan bygge små, faste sjekkskript som fanger feil mekanisk med exit kode `0` eller `1`.
3. Du kan sette opp en uavhengig kontrollagent (**Proof Agent**) som vurderer rå `git diff` mot prosjektregler uten tilgang til arbeideragentens egen forklaring.
4. Du kan skille prosjektdata ut i et eget manifest (**Data Forge**) og styre større funksjoner gjennom korte faser med lagret tilstand og automatisk sjekk i GitHub Actions.
5. Du kan beholde full oversikt i egen kodebase gjennom en snubletråd i `AGENTS.md`, et `Ctrl+F` kodekart i `docs/README.md` og kompakte arkitekturbeslutninger i `developerlog.md`.

## Hvor lang tid det tar

Workshopen tar rundt **6 til 7,5 timer** effektiv tid hvis du skriver, kjører og tester alt selv underveis.

| Del | Estimert tid | Tempo ved siden av studier |
| :--- | :--- | :--- |
| Velkommen | Ca. 20 min | Kort introduksjon, fork og valg av gratis agentverktøy |
| Modul 1. Grunnlaget | 1 til 1,5 timer | En rolig økt med ren HTML, CSS, `AGENTS.md` og første `SKILL.md` |
| Modul 2. Proof Agent | 1,5 til 2 timer | En kveld med første Node skript og uavhengig kontroll |
| Modul 3. Data Forge | 2 til 2,5 timer | En kveld med manifest, `feature-slice`, manuell test og Prettier |
| Modul 4. Orkestrering | Ca. 1 time | En økt med tilstandsfil, hooks og CI |
| Modul 5. Eierskap | 30 til 45 min | En kort avslutningsøkt med kodekart og overtakelse |

Hvis du vil gjennom det kjapt, klarer du hele kurset på en rolig helg. Tar du det ved siden av Noroff og jobb, er du gjennom alt på tre til fire uker uten stress.

## Slik kommer du i gang

Du kan lese og krysse av gjennom hele workshopen på [agentic.yosmel.no](https://agentic.yosmel.no). Progresjonen lagres automatisk i nettleseren din via `localStorage`.

Før vi forker prosjektet og rigger verktøyene, ser vi i neste leksjon på selve grunnen til at denne workshopen finnes, og hvorfor ekte programvareutvikling krever langt mer enn en lang chat.
