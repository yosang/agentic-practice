export const no = {
  site: {
    title: "Agent Skills",
    description: "Praktisk fagmodul i flyttbare agentferdigheter, Proof Agent og Data Forge.",
  },
  nav: {
    openMenuLabel: "Åpne kursmeny",
    menu: "Meny",
    sidebarAria: "Kursoversikt",
    readOf: (completed: number, total: number) => `${completed} av ${total} lest`,
    glossary: "Begreper",
    faq: "Ofte stilte spørsmål",
    localProgress: "Progresjon lagres lokalt",
    reset: "Nullstill",
    resetConfirm: "Nullstille alle avkryssede leksjoner?",
    languageSwitchAria: "Bytt språk",
  },
  home: {
    title: "Agent Skills i praksis",
    leadBeforeLab:
      "En praktisk workshop i å bygge faste rammer rundt KI med flyttbare agentferdigheter, sjekkskript, Proof Agent, Data Forge og kodekart for eierskap. Alt bygges steg for steg i",
    leadBetween: "og testes direkte mot",
    leadAfterDemo: ".",
    kindLabShort: "Praktisk",
    kindTheory: "Fagstoff",
  },
  lesson: {
    notFoundTitle: "Ikke funnet",
    kindLab: "Praktisk øvelse",
    kindTheory: "Fagstoff",
    markRead: "Merk som lest",
    markedRead: "Lest",
    prev: "Forrige",
    next: "Neste",
    fallbackNotice: "",
  },
  pager: {
    back: "Tilbake",
    next: "Neste",
    courseOverview: "Kursoversikt",
    faqTitle: "Ofte stilte spørsmål",
  },
  faq: {
    metaTitle: "Ofte stilte spørsmål | Agent Skills",
    metaDescription:
      "Svar på typiske spørsmål om hvordan workshopen er bygget, kvalitetssikret og strukturert.",
    heading: "Ofte stilte spørsmål",
    description:
      "Svar på typiske spørsmål om hvordan denne workshopen er laget, testet og bygget opp.",
  },
  glossary: {
    metaTitle: "Begreper | Agent Skills",
    metaDescription:
      "Norske forklaringer og mentale knagger for de engelske fagbegrepene, ferdighetene og skriptene i workshopen.",
    heading: "Begreper",
    description:
      "En rask oversikt på rett frem norsk over hva de engelske navnene, ferdighetene og skriptene i workshopen egentlig betyr, og hvor i kurset du møter dem.",
  },
};

export type UiDictionary = typeof no;
