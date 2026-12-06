import Link from "next/link";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

interface GlossaryEntry {
  id: string;
  term: React.ReactNode;
  hook: string;
  lessonHref: string;
  lessonLabel: string;
  paragraphs: React.ReactNode[];
}

interface GlossaryGroup {
  id: string;
  title: string;
  summary: string;
  items: GlossaryEntry[];
}

const GLOSSARY_GROUPS_NO: GlossaryGroup[] = [
  {
    id: "arkitektur",
    title: "Hovedbegreper",
    summary:
      "De sentrale mønstrene i workshopen, hva de egentlig betyr på norsk, og hvorfor de har fått sine engelske navn.",
    items: [
      {
        id: "agents-md",
        term: <code>AGENTS.md</code>,
        hook: "Faste prosjektregler",
        lessonHref: "/lessons/01-modul-1-grunnlaget/02-hva-er-agents-md",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            En kort Markdown fil i roten av prosjektet som kodeeditoren laster automatisk inn i hver
            eneste samtale. Her legger du kun de faste rammene som alltid gjelder i akkurat denne
            kodebasen, som arkitekturkrav, testkommandoer og sikkerhetsgrenser.
          </>,
        ],
      },
      {
        id: "skill-md",
        term: (
          <>
            <code>SKILL.md</code> og Agent Skills
          </>
        ),
        hook: "Flyttbare ferdigheter",
        lessonHref: "/lessons/01-modul-1-grunnlaget/04-fra-agents-til-skills",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            En avgrenset mappe under <code>.agents/skills/</code> med en oppskrift (
            <code>SKILL.md</code>) og eventuelle hjelpeskript eller referansefiler. I motsetning til{" "}
            <code>AGENTS.md</code> følger ikke en ferdighet ett bestemt prosjekt, men kan kopieres
            rett over til neste kodebase uten endringer.
          </>,
        ],
      },
      {
        id: "progressive-disclosure",
        term: "Progressive disclosure",
        hook: "Gradvis innlasting",
        lessonHref: "/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills",
        lessonLabel: "Modul 1",
        paragraphs: [
          <>
            Prinsippet om at agenten kun leser den korte <code>description</code> teksten øverst i
            hver ferdighet ved oppstart, og først åpner resten av <code>SKILL.md</code> og{" "}
            <code>references/</code> når oppgaven faktisk trenger det. Slik unngår du at
            kontekstvinduet fylles av regler som ikke er relevante akkurat nå.
          </>,
        ],
      },
      {
        id: "proof-agent",
        term: "Proof Agent",
        hook: "Uavhengig kontrollagent",
        lessonHref: "/lessons/02-modul-2-proof-agent/02-proof-agent-under-panseret",
        lessonLabel: "Modul 2",
        paragraphs: [
          <>
            En separat KI økt uten chathistorikk som kontrollerer arbeidet til agenten som skrev
            koden. Ordet <em>Proof</em> kommer av at kontrolløren aldri stoler på arbeideragentens
            egen forklaring, men krever konkrete bevis fra rå <code>git diff</code> og eksakte
            linjenumre før den gir dommen <code>PASS</code>, <code>FAIL</code> eller{" "}
            <code>PARTIAL</code>.
          </>,
        ],
      },
      {
        id: "data-forge",
        term: "Data Forge",
        hook: "Kontrollert arbeidsflyt",
        lessonHref: "/lessons/03-modul-3-data-forge/01-data-forge-arkitekturen",
        lessonLabel: "Modul 3",
        paragraphs: [
          <>
            Navnet stammer fra et ingeniørteam hos Procore som kalte verktøykassen sin{" "}
            <em>Data Forge</em> fordi akkurat deres team bygde datapipelines.
          </>,
          <>
            I denne workshopen betyr mønsteret to konkrete ting. All prosjektfakta skilles ut i en
            egen manifestfil så ferdighetene forblir gjenbrukbare, og nye funksjoner bygges trinnvis
            i korte faser så kontekstvinduet holder seg rent.
          </>,
        ],
      },
      {
        id: "hooks",
        term: "Hooks",
        hook: "Automatiske hendelseskroker",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Modul 4",
        paragraphs: [
          <>
            Små kommandoer som selve kodeeditoren fyrer av mekanisk ved bestemte hendelser, som før
            en melding sendes (<code>PreInvocation</code>) eller idet agenten prøver å avslutte
            svaret sitt (<code>Stop</code>). Fordi editoren styrer dem, kan ikke språkmodellen
            glemme eller hoppe over en hook i lange samtaler.
          </>,
        ],
      },
      {
        id: "sikringsskapet",
        term: "Sikringsskapet, snubletråden og ADR",
        hook: "Passiv prosjekthukommelse",
        lessonHref: "/lessons/05-modul-5-eierskap/01-sikringsskapet-og-passiv-hukommelse",
        lessonLabel: "Modul 5",
        paragraphs: [
          <>
            Grepet som gjør at du raskt kan ta over koden manuelt etter at agenter har bygget over
            tid. En kort <strong>snubletråd</strong> på tre linjer i <code>AGENTS.md</code> ber
            agenten oppdatere <strong>sikringsskapet</strong> kun ved viktige arkitekturendringer,
            slik at kodekartet og korte arkitekturbeslutninger (<em>ADR</em>,{" "}
            <em>Architecture Decision Record</em>) ligger oppdatert på disk uten å bruke tokens til
            vanlig.
          </>,
        ],
      },
    ],
  },
  {
    id: "ferdigheter",
    title: "Ferdighetene du bygger i labbene",
    summary:
      "Alle de seks SKILL.md mappene i kurset har engelske mappenavn slik at de fungerer rett i vanlige kodebaser. Her er hva hvert navn faktisk står for.",
    items: [
      {
        id: "clean-ui",
        term: <code>clean-ui</code>,
        hook: "Ryddig grensesnitt",
        lessonHref: "/lessons/01-modul-1-grunnlaget/05-lab-2-din-forste-skill",
        lessonLabel: "Lab 2",
        paragraphs: [
          <>
            Din første rene tekstferdighet uten skript. Den strammer inn design og språk i nettsider
            ved å fjerne typiske KI uvaner som unødvendige merkelapper over overskrifter, tunge
            kortskygger, tankestreker og fylltekst.
          </>,
        ],
      },
      {
        id: "copy-guard",
        term: <code>copy-guard</code>,
        hook: "Språkvakt",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            Ordet <em>copy</em> betyr her brødtekst og overskrifter (som i <em>copywriting</em>),{" "}
            <strong>ikke</strong> kopiering av kode. Ferdigheten er en mekanisk språkvakt som bruker
            et lite Node skript til å fange tankestreker, midtpunkt og kolon i overskrifter med
            eksakt linjenummer.
          </>,
        ],
      },
      {
        id: "proof-verify",
        term: <code>proof-verify</code>,
        hook: "Bevissjekk",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            Selve ferdigheten som setter Proof Agent ut i praksis. Den bygger først en nøytral
            kontrollpakke fra Git og sender den deretter til en fersk kontrollagent som ser etter
            sikkerhetshull, logiske feil og brutte prosjektregler før commit.
          </>,
        ],
      },
      {
        id: "project-init",
        term: <code>project-init</code>,
        hook: "Prosjektskanner",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            Til tross for <em>init</em> i navnet oppretter ikke denne ferdigheten et nytt tomt
            prosjekt slik <code>npm init</code> gjør. Den skanner en eksisterende kodebase og
            lagrer språk, rammeverk, mappestruktur og gyldige kommandoer i en manifestfil, slik at
            andre ferdigheter slipper å gjette.
          </>,
        ],
      },
      {
        id: "feature-slice",
        term: <code>feature-slice</code>,
        hook: "Trinnvis funksjonsbygging",
        lessonHref: "/lessons/03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
        lessonLabel: "Lab 6",
        paragraphs: [
          <>
            Uttrykket <em>slice</em> kommer fra <em>vertical slice</em>, altså en avgrenset
            funksjonsbit bygget hele veien fra backend til grensesnitt. Ferdigheten deler byggingen
            inn i tre faser (plan, fokusert bygging og verifisering) med egne oppskrifter i{" "}
            <code>references/</code>, og tvinger agenten til å vente på godkjenning etter Fase 1.
          </>,
        ],
      },
      {
        id: "architecture-trail",
        term: <code>architecture-trail</code>,
        hook: "Arkitekturspor",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            Ferdigheten som holder sikringsskapet ajour. Den tier helt stille ved vanlige
            småendringer, og oppdaterer kun kodekartet og beslutningsloggen når sikkerhet,
            autentisering, lagring eller datamodell legges om.
          </>,
        ],
      },
    ],
  },
  {
    id: "skript-og-filer",
    title: "Skript og nøkkelfiler under panseret",
    summary:
      "Små hjelpeskript og JSON filer som tar seg av det som krever 100 prosent mekanisk presisjon uten bruk av tokens.",
    items: [
      {
        id: "check-copy",
        term: <code>check-copy.mjs</code>,
        hook: "Tekstsjekk skript",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            Node skriptet inne i <code>copy-guard</code>. Det leser gjennom HTML, Markdown og
            tekstfiler på et tidels sekund, hopper over kodeblokker, og avslutter med exit kode{" "}
            <code>1</code> hvis det finner ulovlige tegn eller kolon i overskrifter.
          </>,
        ],
      },
      {
        id: "prepare-diff",
        term: (
          <>
            <code>prepare-diff.mjs</code> og <code>proof.json</code>
          </>
        ),
        hook: "Kontrollpakke bygger og regelfil",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            <code>proof.json</code> bestemmer hvilke filer som er følsomme (som{" "}
            <code>server.js</code>) og hvilke sikkerhetsregler som gjelder i prosjektet.{" "}
            <code>prepare-diff.mjs</code> henter rå <code>git diff</code> rett fra disken og setter
            sammen en ferdig <strong>kontrollpakke</strong> helt uten støy fra byggechatten.
          </>,
        ],
      },
      {
        id: "discover",
        term: (
          <>
            <code>discover.mjs</code> og <code>project.manifest.json</code>
          </>
        ),
        hook: "Kartleggingsskript og prosjektprofil",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            Ordet <em>discovery</em> betyr her automatisk kartlegging. Skriptet{" "}
            <code>discover.mjs</code> leser <code>package.json</code>, <code>tsconfig.json</code> og
            mappene i prosjektet og skriver fasiten til <code>project.manifest.json</code>, med{" "}
            <code>null</code> på kommandoer som ikke finnes.
          </>,
        ],
      },
      {
        id: "verify-phase",
        term: (
          <>
            <code>verify-phase.mjs</code> og <code>.build-state/</code>
          </>
        ),
        hook: "Faseport og tilstandsmappe",
        lessonHref: "/lessons/04-modul-4-orkestrering/01-lab-7-tilstandsfil",
        lessonLabel: "Lab 7",
        paragraphs: [
          <>
            Når en plan i <code>feature-slice</code> godkjennes, lagres fremdriften som en liten
            JSON fil i <code>.build-state/</code>. Skriptet <code>verify-phase.mjs</code> fungerer
            som en mekanisk portvakt som nekter Fase 2 eller Fase 3 å starte før forrige fase står
            registrert som fullført på disk.
          </>,
        ],
      },
      {
        id: "hook-scripts",
        term: (
          <>
            <code>copy-guard-stop.mjs</code> og <code>context-budget.mjs</code>
          </>
        ),
        hook: "Stoppvakt og kontekstvokter",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Lab 8",
        paragraphs: [
          <>
            To lokale hook skript i Modul 4. <code>copy-guard-stop.mjs</code> tvinger agenten til å
            rette språkfeil før den får lov til å avslutte svaret sitt, mens{" "}
            <code>context-budget.mjs</code> leser tokenbruken og varsler deg ved 30 og 50 prosent
            fylt kontekstvindu.
          </>,
        ],
      },
      {
        id: "kodekart-filer",
        term: (
          <>
            <code>docs/README.md</code> og <code>developerlog.md</code>
          </>
        ),
        hook: "Kodekart og beslutningslogg",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            De to passive filene som <code>architecture-trail</code> holder ved like.{" "}
            <code>docs/README.md</code> er en kompakt <em>Hvor i koden endrer jeg X</em> tabell med
            funksjonsnavn du kan søke opp med <code>Ctrl+F</code>, mens{" "}
            <code>developerlog.md</code> forklarer kort hvorfor viktige arkitekturvalg ble tatt og
            hvilke fallgruver du må passe på.
          </>,
        ],
      },
    ],
  },
];

const GLOSSARY_GROUPS_EN: GlossaryGroup[] = [
  {
    id: "arkitektur",
    title: "Core concepts",
    summary:
      "The central patterns in the workshop, what they mean in practice, and how they fit together.",
    items: [
      {
        id: "agents-md",
        term: <code>AGENTS.md</code>,
        hook: "Standing project rules",
        lessonHref: "/lessons/01-modul-1-grunnlaget/02-hva-er-agents-md",
        lessonLabel: "Module 1",
        paragraphs: [
          <>
            A short Markdown file at the root of the repository that the editor loads automatically
            into every conversation. Keep only the standing guardrails that always apply to this
            specific codebase, such as architecture rules, test commands, and security boundaries.
          </>,
        ],
      },
      {
        id: "skill-md",
        term: (
          <>
            <code>SKILL.md</code> and Agent Skills
          </>
        ),
        hook: "Portable skills",
        lessonHref: "/lessons/01-modul-1-grunnlaget/04-fra-agents-til-skills",
        lessonLabel: "Module 1",
        paragraphs: [
          <>
            A focused folder under <code>.agents/skills/</code> containing a playbook (
            <code>SKILL.md</code>) and optional helper scripts or reference files. Unlike{" "}
            <code>AGENTS.md</code>, a skill is not tied to one repository and can be copied straight
            into your next codebase unchanged.
          </>,
        ],
      },
      {
        id: "progressive-disclosure",
        term: "Progressive disclosure",
        hook: "On demand loading",
        lessonHref: "/lessons/01-modul-1-grunnlaget/06-hvor-bor-skills",
        lessonLabel: "Module 1",
        paragraphs: [
          <>
            The principle that the agent only reads the short <code>description</code> at the top of
            each skill on startup, and only opens the full <code>SKILL.md</code> and{" "}
            <code>references/</code> when the task actually needs them. This prevents irrelevant
            rules from crowding the context window.
          </>,
        ],
      },
      {
        id: "proof-agent",
        term: "Proof Agent",
        hook: "Independent verifier",
        lessonHref: "/lessons/02-modul-2-proof-agent/02-proof-agent-under-panseret",
        lessonLabel: "Module 2",
        paragraphs: [
          <>
            A separate AI session with zero chat history that reviews the work of the agent that
            wrote the code. The verifier never trusts the builder&apos;s summary; it demands raw{" "}
            <code>git diff</code> evidence and exact line numbers before issuing <code>PASS</code>,{" "}
            <code>FAIL</code>, or <code>PARTIAL</code>.
          </>,
        ],
      },
      {
        id: "data-forge",
        term: "Data Forge",
        hook: "Structured build workflow",
        lessonHref: "/lessons/03-modul-3-data-forge/01-data-forge-arkitekturen",
        lessonLabel: "Module 3",
        paragraphs: [
          <>
            The name comes from an engineering team at Procore who called their toolkit{" "}
            <em>Data Forge</em> because their team built data pipelines.
          </>,
          <>
            In this workshop, the pattern means two concrete things. All project facts are separated
            into a manifest file so skills stay reusable, and new features are built in short phases
            so the context window stays clean.
          </>,
        ],
      },
      {
        id: "hooks",
        term: "Hooks",
        hook: "Mechanical lifecycle triggers",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Module 4",
        paragraphs: [
          <>
            Small commands fired mechanically by the editor on specific events, such as before a
            message is sent (<code>PreInvocation</code>) or when the agent tries to finish its reply
            (<code>Stop</code>). Because the editor runs them, the model cannot forget or skip a
            hook in long conversations.
          </>,
        ],
      },
      {
        id: "sikringsskapet",
        term: "Fuse box, tripwire, and ADR",
        hook: "Passive project memory",
        lessonHref: "/lessons/05-modul-5-eierskap/01-sikringsskapet-og-passiv-hukommelse",
        lessonLabel: "Module 5",
        paragraphs: [
          <>
            The technique that lets you take over code manually after agents have built over time. A
            short three line <strong>tripwire</strong> in <code>AGENTS.md</code> tells the agent to
            update the <strong>fuse box</strong> only on major architectural changes, keeping a code
            map and short <em>Architecture Decision Records</em> (<em>ADR</em>) fresh on disk
            without spending tokens on routine edits.
          </>,
        ],
      },
    ],
  },
  {
    id: "ferdigheter",
    title: "The skills you build in the labs",
    summary:
      "All six SKILL.md folders in the course use standard English folder names so they drop straight into real repositories.",
    items: [
      {
        id: "clean-ui",
        term: <code>clean-ui</code>,
        hook: "Clean interface",
        lessonHref: "/lessons/01-modul-1-grunnlaget/05-lab-2-din-forste-skill",
        lessonLabel: "Lab 2",
        paragraphs: [
          <>
            Your first plain text skill without scripts. It tightens web UI design and copy by
            removing common AI habits such as redundant eyebrow labels, heavy card shadows, em
            dashes, and filler text.
          </>,
        ],
      },
      {
        id: "copy-guard",
        term: <code>copy-guard</code>,
        hook: "Deterministic copy linter",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            Here <em>copy</em> means UI text and headings (as in <em>copywriting</em>),{" "}
            <strong>not</strong> copying code. The skill uses a tiny Node script to catch em dashes,
            middle dots, and colons in headings with exact line numbers.
          </>,
        ],
      },
      {
        id: "proof-verify",
        term: <code>proof-verify</code>,
        hook: "Evidence based review",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            The skill that puts Proof Agent into action. It first builds a neutral review bundle
            from Git and then hands it to a fresh verifier agent that checks for security bugs,
            logic errors, and broken project rules before commit.
          </>,
        ],
      },
      {
        id: "project-init",
        term: <code>project-init</code>,
        hook: "Repository scanner",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            Despite <em>init</em> in the name, this skill does not scaffold a blank project like{" "}
            <code>npm init</code>. It scans an existing codebase and records language, framework,
            folder layout, and valid commands into a manifest file so other skills never guess.
          </>,
        ],
      },
      {
        id: "feature-slice",
        term: <code>feature-slice</code>,
        hook: "Phased feature building",
        lessonHref: "/lessons/03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
        lessonLabel: "Lab 6",
        paragraphs: [
          <>
            <em>Slice</em> comes from <em>vertical slice</em>, a scoped piece of functionality built
            all the way from backend to UI. The skill splits work into three phases (plan, focused
            build, and verify) with dedicated recipes in <code>references/</code>, forcing the agent
            to pause for approval after Phase 1.
          </>,
        ],
      },
      {
        id: "architecture-trail",
        term: <code>architecture-trail</code>,
        hook: "Architecture log",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            The skill that keeps the fuse box up to date. It stays silent on ordinary edits and only
            updates the code map and decision log when security, authentication, storage, or the
            data model changes.
          </>,
        ],
      },
    ],
  },
  {
    id: "skript-og-filer",
    title: "Scripts and key files under the hood",
    summary:
      "Small helper scripts and JSON files that handle tasks requiring 100 percent deterministic accuracy with zero tokens.",
    items: [
      {
        id: "check-copy",
        term: <code>check-copy.mjs</code>,
        hook: "Copy check script",
        lessonHref: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        lessonLabel: "Lab 3",
        paragraphs: [
          <>
            The Node script inside <code>copy-guard</code>. It scans HTML, Markdown, and text files
            in a fraction of a second, skips code blocks, and exits with code <code>1</code> if it
            finds disallowed characters or colons in headings.
          </>,
        ],
      },
      {
        id: "prepare-diff",
        term: (
          <>
            <code>prepare-diff.mjs</code> and <code>proof.json</code>
          </>
        ),
        hook: "Review bundle builder and rule file",
        lessonHref: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        lessonLabel: "Lab 4",
        paragraphs: [
          <>
            <code>proof.json</code> declares which files are sensitive (such as{" "}
            <code>server.js</code>) and which security rules apply to the project.{" "}
            <code>prepare-diff.mjs</code> pulls the raw <code>git diff</code> directly from disk and
            assembles a clean <strong>review bundle</strong> free of builder chat noise.
          </>,
        ],
      },
      {
        id: "discover",
        term: (
          <>
            <code>discover.mjs</code> and <code>project.manifest.json</code>
          </>
        ),
        hook: "Discovery script and project profile",
        lessonHref: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        lessonLabel: "Lab 5",
        paragraphs: [
          <>
            <code>discover.mjs</code> reads <code>package.json</code>, <code>tsconfig.json</code>,
            and the repository layout, writing the ground truth to{" "}
            <code>project.manifest.json</code> with <code>null</code> for commands that do not
            exist.
          </>,
        ],
      },
      {
        id: "verify-phase",
        term: (
          <>
            <code>verify-phase.mjs</code> and <code>.build-state/</code>
          </>
        ),
        hook: "Phase gate and state folder",
        lessonHref: "/lessons/04-modul-4-orkestrering/01-lab-7-tilstandsfil",
        lessonLabel: "Lab 7",
        paragraphs: [
          <>
            When a <code>feature-slice</code> plan is approved, progress is written to a small JSON
            file in <code>.build-state/</code>. The <code>verify-phase.mjs</code> script acts as a
            mechanical gatekeeper that refuses to start Phase 2 or Phase 3 until the previous phase
            is recorded as complete on disk.
          </>,
        ],
      },
      {
        id: "hook-scripts",
        term: (
          <>
            <code>copy-guard-stop.mjs</code> and <code>context-budget.mjs</code>
          </>
        ),
        hook: "Stop guard and context monitor",
        lessonHref: "/lessons/04-modul-4-orkestrering/02-lab-8-regler-og-hooks",
        lessonLabel: "Lab 8",
        paragraphs: [
          <>
            Two local hook scripts in Module 4. <code>copy-guard-stop.mjs</code> forces the agent to
            fix copy violations before it is allowed to finish its reply, while{" "}
            <code>context-budget.mjs</code> reads token usage and warns you at 30 and 50 percent
            context fill.
          </>,
        ],
      },
      {
        id: "kodekart-filer",
        term: (
          <>
            <code>docs/README.md</code> and <code>developerlog.md</code>
          </>
        ),
        hook: "Code map and decision log",
        lessonHref: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        lessonLabel: "Lab 10",
        paragraphs: [
          <>
            The two passive files maintained by <code>architecture-trail</code>.{" "}
            <code>docs/README.md</code> is a compact <em>Where in the code do I change X</em> table
            with function names you can search with <code>Ctrl+F</code>, while{" "}
            <code>developerlog.md</code> briefly explains why key architectural decisions were made
            and which pitfalls to watch out for.
          </>,
        ],
      },
    ],
  },
];

interface GlossaryViewProps {
  locale: Locale;
}

export function GlossaryView({ locale }: GlossaryViewProps) {
  const dict = getDictionary(locale);
  const groups = locale === "en" ? GLOSSARY_GROUPS_EN : GLOSSARY_GROUPS_NO;

  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <h1 className="lesson-title">{dict.glossary.heading}</h1>
        <p className="lesson-description">{dict.glossary.description}</p>
      </header>

      <div className="glossary-sections">
        {groups.map((group) => (
          <section key={group.id} className="glossary-group">
            <div className="glossary-group-head">
              <h2 className="glossary-group-title">{group.title}</h2>
              <p className="glossary-group-summary">{group.summary}</p>
            </div>

            <div className="glossary-list">
              {group.items.map((item) => (
                <div key={item.id} id={item.id} className="glossary-item">
                  <div className="glossary-head">
                    <div className="glossary-titles">
                      <h3 className="glossary-term">{item.term}</h3>
                      <span className="glossary-norwegian">{item.hook}</span>
                    </div>
                    <Link href={localizeHref(item.lessonHref, locale)} className="glossary-ref">
                      {item.lessonLabel}
                    </Link>
                  </div>
                  <div className="glossary-body">
                    {item.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="lesson-footer">
        <div className="pager">
          <Link href={localizeHref("/", locale)} className="pager-link">
            <span className="pager-label">{dict.pager.back}</span>
            <span className="pager-title">{dict.pager.courseOverview}</span>
          </Link>
          <Link href={localizeHref("/faq", locale)} className="pager-link next">
            <span className="pager-label">{dict.pager.next}</span>
            <span className="pager-title">{dict.pager.faqTitle}</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
