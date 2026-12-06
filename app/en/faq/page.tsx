import type { Metadata } from "next";
import { FaqView } from "@/components/views/FaqView";
import { getDictionary } from "@/lib/i18n/dict";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.faq.metaTitle,
  description: dict.faq.metaDescription,
};

export default function EnglishFaqPage() {
  return <FaqView locale="en" />;
}
