"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import type { CourseSection } from "@/lib/course";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";
import { useCourseProgress } from "@/lib/progress";

interface CourseOverviewProps {
  sections: CourseSection[];
  locale?: Locale;
}

export function CourseOverview({ sections, locale = "no" }: CourseOverviewProps) {
  const { hydrated, isRead } = useCourseProgress();
  const dict = getDictionary(locale);

  return (
    <div className="module-list">
      {sections.map((section) => (
        <section key={section.slug} className="module-block">
          <h2 className="module-heading">{section.title}</h2>
          {section.summary ? <p className="module-summary">{section.summary}</p> : null}

          <ul className="lesson-rows">
            {section.lessons.map((lesson) => {
              const done = hydrated && isRead(lesson.id);
              return (
                <li key={lesson.id}>
                  <Link
                    href={localizeHref(
                      `/lessons/${lesson.sectionSlug}/${lesson.lessonSlug}`,
                      locale
                    )}
                    className="lesson-row"
                  >
                    <span className="lesson-row-left">
                      <span className={`nav-status ${done ? "done" : ""}`} aria-hidden="true">
                        <Check size={11} strokeWidth={2.5} />
                      </span>
                      <span className="lesson-row-title">{lesson.title}</span>
                    </span>
                    <span className="lesson-row-meta">
                      <span className="lesson-kind">
                        {lesson.kind === "lab" ? dict.home.kindLabShort : dict.home.kindTheory}
                      </span>
                      <span>{lesson.duration}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
