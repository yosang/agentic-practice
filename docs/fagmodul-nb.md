# Fagmodul i Agent Skills

En praktisk workshop for utviklere og studenter som vil gå fra tilfeldige chatprompter til en fast, gjenbrukbar arbeidsflyt for KI agenter. Opplegget bygger på prinsippene i GitHub sin guide [Build once, run on any agent](https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/), inkludert **Proof Agent** og **Data Forge**.

Hele kurset ligger åpent på [agentic.yosmel.no](https://agentic.yosmel.no) og kan følges gratis i ditt eget tempo uten betalingskort. Du bygger ferdigheter, skript og manifester steg for steg i en egen `lab/` mappe og tester alt direkte mot den medfølgende `demo-app/` serveren, helt uten å risikere kode i egne prosjekter.

## Hva dette handler om

Når du bruker KI gjennom løse enkeltmeldinger i en chat, forsvinner reglene så snart vinduet lukkes. Legger du derimot alt inn i en stor prosjektfil, fylles kontekstvinduet med støy og presisjonen faller etter hvert som oppgaven vokser.

I denne fagmodulen lærer du å fordele arbeidet bevisst på **tre kontrollnivåer**. Du bruker flyttbare `.agents/skills/` mapper med `SKILL.md` og gradvis innlasting (*progressive disclosure*) på **Nivå 1**, korte `AGENTS.md` filer for faste prosjektregler på **Nivå 2**, og lynraske Node skript kjedet inn i lokale `Stop` hooks og GitHub Actions på **Nivå 3**. I tillegg setter du opp en uavhengig kontrollagent uten chathistorikk som vurderer rå `git diff` før commit, og et passivt kodekart som gjør det lett å ta over koden manuelt. Det samme oppsettet fungerer på tvers av Google Antigravity, GitHub Copilot i VS Code, Cursor og Claude Code.

## Hva du skal bygge

Workshopen består av en kort oppstartsdel, fem fagmoduler med ti hovedlabber, praktiske mellomsteg og en valgfri sluttutfordring i en ekte kodebase. Du trenger bare Node.js, Git og et valgfritt agentverktøy.

| Modul | Hva du bygger | Estimert tid |
| :--- | :--- | :--- |
| Velkommen | Introduksjon, arbeidsflyt i åpen kildekode med fork og oppsett av gratis agentverktøy | Ca. 20 min |
| Modul 1. Grunnlaget | Din første `AGENTS.md` med modulær pensum CSS i `my-website/`, den flyttbare ferdigheten `clean-ui` (`SKILL.md`) og automatisk oppdagelse i `.agents/skills/` | 1 til 1,5 timer |
| Modul 2. Proof Agent | Et deterministisk sjekkskript (`copy-guard` med `check-copy.mjs`), en uavhengig kontrollagent (`proof-verify` med `prepare-diff.mjs` og `proof.json`), selvgående kontroll i `demo-app/` og de tre kontrollnivåene | 1,5 til 2 timer |
| Modul 3. Data Forge | Prosjektskanneren `project-init` (`discover.mjs` og `project.manifest.json`), faseinndelt bygging med `feature-slice` og `references/`, manuell API testing i Postman, Prettier i Fase 3 og selvgående byggeflyt i `demo-app/` | 2 til 2,5 timer |
| Modul 4. Orkestrering | Mekanisk fasesjekk med tilstandsfil (`.build-state/` og `verify-phase.mjs`) kjedet med `proof-verify`, slank `AGENTS.md` på Nivå 2, lokal `Stop` hook (`copy-guard-stop.mjs`) og automatisk sjekk i GitHub Actions på Nivå 3 | Ca. 1 time |
| Modul 5. Eierskap | Snubletråd i `AGENTS.md`, ferdigheten `architecture-trail`, søkbart `Ctrl+F` kodekart i `docs/README.md`, kompakte arkitekturbeslutninger (ADR) i `developerlog.md`, teknisk overtakelse på 20 sekunder og valgfri Pull Request utfordring | 30 til 45 min |

## Hva du sitter igjen med

Når du er ferdig med alle fem modulene, har du bygget et komplett lite økosystem som du kan ta med deg rett inn i skoleprosjekter, eksamen og jobb.

1. Du kan styre en KI agent på tre tydelige kontrollnivåer med slanke `AGENTS.md` filer og flyttbare `.agents/skills/` mapper som kun laster inn detaljer når oppgaven krever det.
2. Du kan skrive små, deterministiske Node skript uten tunge avhengigheter som fanger feil med exit kode `0` eller `1`, og håndheve dem automatisk med lokale `Stop` hooks og GitHub Actions.
3. Du kan sette opp en uavhengig kontrollagent (**Proof Agent**) som vurderer rå `git diff` mot prosjektets egne regler i `proof.json` uten chathistorikk, og leverer `PASS`, `FAIL` eller `PARTIAL` med eksakte linjenumre.
4. Du kan skille prosjektfakta ut i `project.manifest.json` (**Data Forge**) og bygge nye funksjoner kontrollert i tre faser med godkjent plan, Prettier, automatiske tester og lagret tilstand i `.build-state/` mellom økter.
5. Du beholder full oversikt og eierskap i egen kodebase gjennom en stille snubletråd i `AGENTS.md`, et `Ctrl+F` kodekart i `docs/README.md` og korte arkitekturbeslutninger i `developerlog.md`, slik at du kan ta tilbake tastaturet på 20 sekunder.

## Slik kommer du i gang

1. Åpne kursportalen på [agentic.yosmel.no](https://agentic.yosmel.no). Progresjonen din lagres lokalt i nettleseren uten innlogging.
2. Fork kildekoden på [github.com/yosang/agentic](https://github.com/yosang/agentic) til din egen GitHub konto og klon din egen kopi lokalt, slik at du samtidig øver på vanlig arbeidsflyt i åpen kildekode med Issues og Pull Requests.
3. Åpne prosjektet i et agentverktøy og start på Modul 1. Du kan gjennomføre hele workshopen gratis uten betalingskort med **Google Antigravity** eller **GitHub Copilot i VS Code** (Free eller GitHub Student Developer Pack), eller bruke **Cursor** eller **Claude Code**.

Regn med rundt **6 til 7,5 timer** effektiv tid totalt. Du kan ta alt på en rolig helg, eller fordele en modul i uka ved siden av studier og jobb.
