import Link from "next/link";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

interface FaqItem {
  id: string;
  question: string;
  paragraphs: React.ReactNode[];
  defaultOpen?: boolean;
}

const FAQ_ITEMS_NO: FaqItem[] = [
  {
    id: "bygget-med-ki",
    question: "Har du bygget denne workshopen med KI?",
    defaultOpen: true,
    paragraphs: [
      <>
        Ja, arkitekturen og selve implementasjonen av kursportalen er bygget med støtte fra KI.
        Samtidig er kildene og referansene i workshopen helt reelle, blant annet GitHub guiden{" "}
        <a
          href="https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/"
          target="_blank"
          rel="noreferrer"
        >
          Build once, run on any agent
        </a>{" "}
        som la grunnlaget for hele opplegget, sammen med mine egne ferdigheter som ble brukt aktivt
        under utviklingen.
      </>,
      <>
        Ingenting i pensumet er funnet på eller gjettet seg frem til. Jeg har selv gått gjennom hele
        workshopen leksjon for leksjon, testet all kode i mitt eget private VS Code oppsett og
        dobbeltsjekket at alt fungerer som beskrevet før publisering.
      </>,
    ],
  },
  {
    id: "ingen-skills-i-repoet",
    question: "Hvorfor ligger det ingen egne SKILL.md filer eller agentoppsett i dette repoet?",
    defaultOpen: true,
    paragraphs: [
      <>
        Bortsett fra den autogenererte <code>AGENTS.md</code> filen som Next.js oppretter
        automatisk, er dette helt bevisst.
      </>,
      <>
        Mine egne ferdigheter ligger i et eget privat repo (<code>yosang/skills</code>) som jeg har
        bygget og brukt lenge før dette prosjektet ble til. Når jeg jobber med denne workshopen,
        bruker jeg de ferdighetene utenfra.
      </>,
      <>
        Hensikten er å holde øvingsrepoet ryddig, oversiktlig og uten fasit eller unødvendig støy,
        slik at det er enkelt for deg å navigere i koden og bygge dine egne ferdigheter i{" "}
        <code>lab/</code>.
      </>,
    ],
  },
  {
    id: "hvorfor-skills-og-skript",
    question:
      "Hvorfor skrive SKILL.md filer og faste sjekkskript når KI modellene stadig blir smartere?",
    paragraphs: [
      <>
        Selv sterke modeller tar snarveier eller gjetter når kravene er uklare og resultatet ikke
        verifiseres. Flyttbare <code>SKILL.md</code> filer og faste sjekkskript gir deg kontroll,
        repeterbarhet og eierskap, uavhengig av hvilken modell som er best neste måned.
      </>,
    ],
  },
  {
    id: "verktoyuavhengig",
    question: "Er workshopen låst til ett bestemt KI verktøy?",
    paragraphs: [
      <>
        Nei. Mønstrene du lærer (strukturerte <code>SKILL.md</code> ferdigheter, lokale sjekkskript,
        Proof Agent og Data Forge) er laget for å være flyttbare. Du kan bruke dem med Google
        Antigravity, GitHub Copilot, Cursor eller Claude Code, og ta dem med videre hvis du bytter
        verktøy senere.
      </>,
    ],
  },
  {
    id: "vibe-coding",
    question: "Er dette vibe coding, eller lærer jeg faktisk programvareutvikling?",
    paragraphs: [
      <>
        Workshopen trener deg i å bygge en tydelig arkitektur rundt programvareutvikling med KI
        assistanse. Du spesifiserer konkrete rammer, krever bevis gjennom tester og faste
        sjekkskript, og undersøker og tester koden selv underveis.
      </>,
      <>
        Målet er at du beholder fullt eierskap til hele kodebasen, også når en utvikler skal overta
        prosjektet senere. Løsningen struktureres slik at en utvikler på hvilket som helst nivå kan
        gå inn, forstå koden og gjøre endringer manuelt uten å være avhengig av KI.
      </>,
    ],
  },
  {
    id: "skole-og-eksamen",
    question: "Kan jeg bruke dette oppsettet på skoleoppgaver og eksamen?",
    paragraphs: [
      <>
        Følg alltid retningslinjene til skolen din og oppgi bruk av KI der det kreves. Oppsettet i
        denne workshopen er ment som en ansvarlig arbeidsmåte der du selv legger arkitekturen, tar
        de faglige valgene og forstår hver linje du leverer fra deg.
      </>,
      <>
        Unngå å la en agent skrive logikk eller struktur du ikke klarer å bygge og forklare på egen
        hånd med lukket skjerm. Arbeidsgivere merker raskt i tekniske intervjuer om du behersker
        grunnfaget uten KI støtte, og ekte kompetanse krever at du gjør selve tenkingen selv.
      </>,
    ],
  },
  {
    id: "demo-app-uten-rammeverk",
    question: "Hvorfor er demo-app/ bygget helt uten rammeverk og eksterne pakker?",
    paragraphs: [
      <>
        Det er et bevisst valg for å fjerne støy. Når <code>demo-app/</code> kjører rett på vanlig
        Node.js uten byggesteg eller pakkefeil, kan du bruke all energien på å lære
        agentferdigheter, arbeidsflyt og verifisering.
      </>,
    ],
  },
  {
    id: "lokalt-eller-nettleser",
    question: "Må jeg klone repoet og kjøre det lokalt, eller holder det å lese på nettsiden?",
    paragraphs: [
      <>
        Du kan lese hele fagstoffet direkte på nettsiden. For å få fullt utbytte av øvelsene i{" "}
        <code>lab/</code> og teste dem direkte mot <code>demo-app/</code>, anbefales det å forke og
        klone repoet lokalt.
      </>,
    ],
  },
  {
    id: "ulik-agent-output",
    question: "Hva om agenten min skriver litt annen kode enn på skjermbildene i kurset?",
    paragraphs: [
      <>
        Det er helt normalt. Språkmodeller formulerer planer, funksjonsnavn og hjelpevariabler litt
        forskjellig fra kjøring til kjøring og fra modell til modell.
      </>,
      <>
        Det viktige i workshopen er at rammene rundt holder, altså at agenten stopper for
        godkjenning i Fase 1, at sjekkskriptene svarer med exit kode <code>0</code>, at{" "}
        <code>npm test</code> består, og at kontrollagenten fanger ekte regelbrudd.
      </>,
    ],
  },
  {
    id: "progresjon",
    question: "Hvor lagres fremgangen min?",
    paragraphs: [
      <>
        Avkryssede leksjoner lagres kun lokalt i nettleseren din (<code>localStorage</code>), helt
        uten innlogging eller sporing. Bytter du nettleser eller enhet, starter avkrysningen på
        nytt.
      </>,
    ],
  },
  {
    id: "feil-og-forbedringer",
    question: "Hvordan melder jeg fra om feil eller forslag til forbedringer?",
    paragraphs: [
      <>
        Finner du feil i fagstoffet, ødelagte lenker eller noe som kan forbedres, opprett gjerne en
        Issue eller send inn en Pull Request i GitHub repoet.
      </>,
    ],
  },
];

const FAQ_ITEMS_EN: FaqItem[] = [
  {
    id: "bygget-med-ki",
    question: "Did you build this workshop with AI?",
    defaultOpen: true,
    paragraphs: [
      <>
        Yes, the architecture and implementation of the course portal were built with AI assistance.
        At the same time, every source and reference in the workshop is real, including GitHub&apos;s
        guide{" "}
        <a
          href="https://blog.github.com/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/"
          target="_blank"
          rel="noreferrer"
        >
          Build once, run on any agent
        </a>{" "}
        which laid the foundation for the curriculum, together with my own skills used actively
        during development.
      </>,
      <>
        Nothing in the curriculum is made up or guessed. I have walked through the entire workshop
        lesson by lesson, tested all code in my own VS Code setup, and verified that everything
        works as described before publishing.
      </>,
    ],
  },
  {
    id: "ingen-skills-i-repoet",
    question: "Why are there no personal SKILL.md files or agent configs in this repo?",
    defaultOpen: true,
    paragraphs: [
      <>
        Aside from the generated <code>AGENTS.md</code> file created by Next.js, this is
        completely intentional.
      </>,
      <>
        My own skills live in a separate private repository (<code>yosang/skills</code>) that I
        built and used long before this project existed. When working on this workshop, I use those
        skills from the outside.
      </>,
      <>
        The goal is to keep the exercise repository clean, readable, and free of spoilers or extra
        noise, making it easy for you to navigate the code and build your own skills inside{" "}
        <code>lab/</code>.
      </>,
    ],
  },
  {
    id: "hvorfor-skills-og-skript",
    question: "Why write SKILL.md files and fixed check scripts when AI models keep getting smarter?",
    paragraphs: [
      <>
        Even strong models take shortcuts or guess when requirements are vague and results are not
        verified. Portable <code>SKILL.md</code> files and deterministic check scripts give you
        control, repeatability, and ownership regardless of which model is best next month.
      </>,
    ],
  },
  {
    id: "verktoyuavhengig",
    question: "Is the workshop locked to one specific AI tool?",
    paragraphs: [
      <>
        No. The patterns you learn (structured <code>SKILL.md</code> skills, local check scripts,
        Proof Agent, and Data Forge) are designed to be portable. You can use them with Google
        Antigravity, GitHub Copilot, Cursor, or Claude Code, and take them with you if you switch
        tools later.
      </>,
    ],
  },
  {
    id: "vibe-coding",
    question: "Is this vibe coding, or will I actually learn software engineering?",
    paragraphs: [
      <>
        The workshop trains you to build a clear engineering architecture around AI assisted
        development. You define explicit boundaries, demand evidence through tests and deterministic
        check scripts, and inspect and test the code yourself along the way.
      </>,
      <>
        The goal is to keep full ownership of the entire codebase, including when another developer
        takes over later. Everything is structured so a developer at any level can step in,
        understand the code, and make manual changes without depending on AI.
      </>,
    ],
  },
  {
    id: "skole-og-eksamen",
    question: "Can I use this setup for school assignments and exams?",
    paragraphs: [
      <>
        Always follow your school&apos;s guidelines and disclose AI usage where required. The setup
        in this workshop is meant as a responsible workflow where you design the architecture, make
        the engineering decisions, and understand every line you submit.
      </>,
      <>
        Avoid letting an agent write logic or structure you cannot build and explain on your own
        with the screen closed. Employers quickly notice in technical interviews whether you master
        the fundamentals without AI assistance, and real competence requires doing the thinking
        yourself.
      </>,
    ],
  },
  {
    id: "demo-app-uten-rammeverk",
    question: "Why is demo-app/ built without frameworks or external packages?",
    paragraphs: [
      <>
        That is a deliberate choice to cut noise. When <code>demo-app/</code> runs directly on
        plain Node.js without build steps or package issues, you can spend all your energy learning
        agent skills, workflows, and verification.
      </>,
    ],
  },
  {
    id: "lokalt-eller-nettleser",
    question: "Do I need to clone the repo and run it locally, or is reading on the website enough?",
    paragraphs: [
      <>
        You can read all the material directly on the website. To get the full benefit of the
        exercises in <code>lab/</code> and test them directly against <code>demo-app/</code>, we
        recommend forking and cloning the repository locally.
      </>,
    ],
  },
  {
    id: "ulik-agent-output",
    question: "What if my agent writes slightly different code than the screenshots in the course?",
    paragraphs: [
      <>
        That is completely normal. Language models phrase plans, function names, and helper
        variables slightly differently from run to run and across models.
      </>,
      <>
        What matters in this workshop is that the guardrails hold, meaning the agent pauses for
        approval in Phase 1, the check scripts exit with code <code>0</code>, <code>npm test</code>{" "}
        passes, and the independent verifier catches real rule violations.
      </>,
    ],
  },
  {
    id: "progresjon",
    question: "Where is my progress saved?",
    paragraphs: [
      <>
        Completed lessons are stored only locally in your browser (<code>localStorage</code>), with
        no login or tracking. If you switch browsers or devices, your checklist starts fresh.
      </>,
    ],
  },
  {
    id: "feil-og-forbedringer",
    question: "How do I report mistakes or suggest improvements?",
    paragraphs: [
      <>
        If you spot errors in the material, broken links, or anything that could be improved, feel
        free to open an Issue or submit a Pull Request in the GitHub repository.
      </>,
    ],
  },
];

interface FaqViewProps {
  locale: Locale;
}

export function FaqView({ locale }: FaqViewProps) {
  const dict = getDictionary(locale);
  const items = locale === "en" ? FAQ_ITEMS_EN : FAQ_ITEMS_NO;

  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <h1 className="lesson-title">{dict.faq.heading}</h1>
        <p className="lesson-description">{dict.faq.description}</p>
      </header>

      <div className="faq-list">
        {items.map((item) => (
          <details key={item.id} className="faq-item" open={item.defaultOpen}>
            <summary className="faq-question">
              <span>{item.question}</span>
              <span className="faq-indicator" aria-hidden="true" />
            </summary>
            <div className="faq-answer prose">
              {item.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>

      <footer className="lesson-footer">
        <Link href={localizeHref("/", locale)} className="pager-link">
          <span className="pager-label">{dict.pager.back}</span>
          <span className="pager-title">{dict.pager.courseOverview}</span>
        </Link>
      </footer>
    </article>
  );
}
