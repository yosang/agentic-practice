"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { LessonSummary } from "@/lib/course";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";
import { useCourseProgress } from "@/lib/progress";

interface LessonActionsProps {
  lessonId: string;
  prev: LessonSummary | null;
  next: LessonSummary | null;
  locale?: Locale;
}

export function LessonActions({ lessonId, prev, next, locale = "no" }: LessonActionsProps) {
  const { hydrated, isRead, toggleRead, markRead } = useCourseProgress();
  const done = hydrated && isRead(lessonId);
  const dict = getDictionary(locale);

  return (
    <footer className="lesson-footer">
      <button
        type="button"
        className={`read-toggle ${done ? "done" : ""}`}
        onClick={() => toggleRead(lessonId)}
        aria-pressed={done}
      >
        <Check size={16} strokeWidth={2.2} />
        <span>{done ? dict.lesson.markedRead : dict.lesson.markRead}</span>
      </button>

      <div className="pager">
        {prev ? (
          <Link
            href={localizeHref(`/lessons/${prev.sectionSlug}/${prev.lessonSlug}`, locale)}
            className="pager-link"
          >
            <span className="pager-label">
              <ArrowLeft size={13} />
              {dict.lesson.prev}
            </span>
            <span className="pager-title">{prev.title}</span>
          </Link>
        ) : (
          <div className="pager-spacer" />
        )}

        {next ? (
          <Link
            href={localizeHref(`/lessons/${next.sectionSlug}/${next.lessonSlug}`, locale)}
            className="pager-link next"
            onClick={() => markRead(lessonId)}
          >
            <span className="pager-label">
              {dict.lesson.next}
              <ArrowRight size={13} />
            </span>
            <span className="pager-title">{next.title}</span>
          </Link>
        ) : null}
      </div>
    </footer>
  );
}
