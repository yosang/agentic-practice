import type { UiDictionary } from "./no";

export const en: UiDictionary = {
  site: {
    title: "Agent Skills",
    description: "Hands on workshop in portable agent skills, Proof Agent, and Data Forge.",
  },
  nav: {
    openMenuLabel: "Open course menu",
    menu: "Menu",
    sidebarAria: "Course overview",
    readOf: (completed: number, total: number) => `${completed} of ${total} read`,
    glossary: "Glossary",
    faq: "FAQ",
    localProgress: "Progress is saved locally",
    reset: "Reset",
    resetConfirm: "Reset all completed lessons?",
    languageSwitchAria: "Switch language",
  },
  home: {
    title: "Agent Skills in Practice",
    leadBeforeLab:
      "A hands on workshop on building solid guardrails around AI with portable agent skills, check scripts, Proof Agent, Data Forge, and code maps for ownership. Everything is built step by step in",
    leadBetween: "and tested directly against",
    leadAfterDemo: ".",
    kindLabShort: "Lab",
    kindTheory: "Theory",
  },
  lesson: {
    notFoundTitle: "Not found",
    kindLab: "Hands on lab",
    kindTheory: "Theory",
    markRead: "Mark as read",
    markedRead: "Read",
    prev: "Previous",
    next: "Next",
    fallbackNotice:
      "This lesson has not been translated to English yet. Showing the Norwegian original.",
  },
  pager: {
    back: "Back",
    next: "Next",
    courseOverview: "Course overview",
    faqTitle: "Frequently asked questions",
  },
  faq: {
    metaTitle: "FAQ | Agent Skills",
    metaDescription:
      "Answers to common questions about how this workshop is built, verified, and structured.",
    heading: "Frequently asked questions",
    description:
      "Answers to common questions about how this workshop is made, tested, and structured.",
  },
  glossary: {
    metaTitle: "Glossary | Agent Skills",
    metaDescription:
      "Clear explanations and mental models for the core concepts, skills, and scripts in the workshop.",
    heading: "Glossary",
    description:
      "A quick, plain overview of what the core concepts, skills, and scripts in the workshop mean, and where you meet them.",
  },
};
