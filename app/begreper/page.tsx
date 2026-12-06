import type { Metadata } from "next";
import { GlossaryView } from "@/components/views/GlossaryView";
import { getDictionary } from "@/lib/i18n/dict";

const dict = getDictionary("no");

export const metadata: Metadata = {
  title: dict.glossary.metaTitle,
  description: dict.glossary.metaDescription,
};

export default function GlossaryPage() {
  return <GlossaryView locale="no" />;
}
