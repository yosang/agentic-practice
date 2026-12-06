import type { Metadata } from "next";
import { GlossaryView } from "@/components/views/GlossaryView";
import { getDictionary } from "@/lib/i18n/dict";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.glossary.metaTitle,
  description: dict.glossary.metaDescription,
};

export default function EnglishGlossaryPage() {
  return <GlossaryView locale="en" />;
}
