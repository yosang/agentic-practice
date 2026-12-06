import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { getDictionary } from "@/lib/i18n/dict";

const dict = getDictionary("en");

export const metadata: Metadata = {
  title: dict.site.title,
  description: dict.site.description,
};

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
