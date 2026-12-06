import { notFound } from "next/navigation";
import { LessonActions } from "@/components/LessonActions";
import { getLessonBySlug } from "@/lib/course";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

interface LessonViewProps {
  section: string;
  lesson: string;
  locale: Locale;
}

export function LessonView({ section, lesson, locale }: LessonViewProps) {
  const detail = getLessonBySlug(section, lesson, locale);
  const dict = getDictionary(locale);

  if (!detail) {
    notFound();
  }

  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <div className="lesson-meta">
          <span>{detail.sectionTitle}</span>
          <span>{detail.kind === "lab" ? dict.lesson.kindLab : dict.lesson.kindTheory}</span>
          <span>{detail.duration}</span>
        </div>
        <h1 className="lesson-title">{detail.title}</h1>
        {detail.description ? <p className="lesson-description">{detail.description}</p> : null}
      </header>

      {detail.isFallback && dict.lesson.fallbackNotice ? (
        <p className="fallback-notice" role="status">
          {dict.lesson.fallbackNotice}
        </p>
      ) : null}

      <div className="prose" dangerouslySetInnerHTML={{ __html: detail.html }} />

      <LessonActions
        lessonId={detail.id}
        prev={detail.prev}
        next={detail.next}
        locale={locale}
      />
    </article>
  );
}
