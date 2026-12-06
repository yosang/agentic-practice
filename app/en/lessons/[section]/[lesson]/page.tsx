import type { Metadata } from "next";
import { LessonView } from "@/components/views/LessonView";
import { getAllLessons, getLessonBySlug } from "@/lib/course";
import { getDictionary } from "@/lib/i18n/dict";

interface LessonPageProps {
  params: Promise<{
    section: string;
    lesson: string;
  }>;
}

export async function generateStaticParams() {
  return getAllLessons("en").map((lesson) => ({
    section: lesson.sectionSlug,
    lesson: lesson.lessonSlug,
  }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { section, lesson } = await params;
  const detail = getLessonBySlug(section, lesson, "en");
  const dict = getDictionary("en");
  if (!detail) {
    return { title: dict.lesson.notFoundTitle };
  }
  return {
    title: `${detail.title} | ${dict.site.title}`,
    description: detail.description,
  };
}

export default async function EnglishLessonPage({ params }: LessonPageProps) {
  const { section, lesson } = await params;
  return <LessonView section={section} lesson={lesson} locale="en" />;
}
