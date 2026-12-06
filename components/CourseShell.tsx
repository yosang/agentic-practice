"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Check, CircleHelp, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { CourseSection } from "@/lib/course";
import { getLocaleFromPathname, localizeHref, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";
import { useCourseProgress } from "@/lib/progress";

interface CourseShellProps {
  sectionsByLocale: Record<Locale, CourseSection[]>;
  children: React.ReactNode;
}

export function CourseShell({ sectionsByLocale, children }: CourseShellProps) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(locale);
  const sections = sectionsByLocale[locale];

  const [menuOpen, setMenuOpen] = useState(false);
  const { readIds, hydrated, isRead, resetProgress } = useCourseProgress();

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "nb";
  }, [locale]);

  const homeHref = localizeHref("/", locale);
  const glossaryHref = localizeHref("/begreper", locale);
  const faqHref = localizeHref("/faq", locale);

  const totalLessons = sections.reduce((sum, section) => sum + section.lessons.length, 0);
  const completedCount = hydrated
    ? sections.reduce(
        (sum, section) =>
          sum + section.lessons.filter((lesson) => readIds.includes(lesson.id)).length,
        0
      )
    : 0;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <>
      <header className="mobile-bar">
        <Link href={homeHref} className="mobile-brand" onClick={() => setMenuOpen(false)}>
          {dict.site.title}
        </Link>
        <div className="mobile-actions">
          <LanguageSwitch locale={locale} onSwitch={() => setMenuOpen(false)} />
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={dict.nav.openMenuLabel}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            <span>{dict.nav.menu}</span>
          </button>
        </div>
      </header>

      <div
        className={`overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div className="shell">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`} aria-label={dict.nav.sidebarAria}>
          <div className="sidebar-head">
            <div className="sidebar-brand-row">
              <Link href={homeHref} className="brand-link" onClick={() => setMenuOpen(false)}>
                {dict.site.title}
              </Link>
              <LanguageSwitch locale={locale} onSwitch={() => setMenuOpen(false)} />
            </div>

            <div className="progress-block">
              <div className="progress-row">
                <span>{dict.nav.readOf(completedCount, totalLessons)}</span>
                <span>{percent}%</span>
              </div>
              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            {sections.map((section) => {
              const sectionDone = hydrated
                ? section.lessons.filter((lesson) => isRead(lesson.id)).length
                : 0;

              return (
                <div key={section.slug} className="nav-section">
                  <div className="nav-section-head">
                    <span>{section.title}</span>
                    <span>
                      {sectionDone}/{section.lessons.length}
                    </span>
                  </div>
                  <ul className="nav-list">
                    {section.lessons.map((lesson) => {
                      const href = localizeHref(
                        `/lessons/${lesson.sectionSlug}/${lesson.lessonSlug}`,
                        locale
                      );
                      const active = pathname === href;
                      const done = hydrated && isRead(lesson.id);

                      return (
                        <li key={lesson.id}>
                          <Link
                            href={href}
                            className={`nav-item ${active ? "active" : ""}`}
                            onClick={() => setMenuOpen(false)}
                          >
                            <span className={`nav-status ${done ? "done" : ""}`} aria-hidden="true">
                              <Check size={11} strokeWidth={2.5} />
                            </span>
                            <span>{lesson.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>

          <div className="sidebar-extra">
            <Link
              href={glossaryHref}
              className={`nav-item nav-item-aux ${pathname === glossaryHref ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon" aria-hidden="true">
                <BookOpen size={15} strokeWidth={1.9} />
              </span>
              <span>{dict.nav.glossary}</span>
            </Link>
            <Link
              href={faqHref}
              className={`nav-item nav-item-aux ${pathname === faqHref ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon" aria-hidden="true">
                <CircleHelp size={15} strokeWidth={1.9} />
              </span>
              <span>{dict.nav.faq}</span>
            </Link>
          </div>

          <div className="sidebar-foot">
            <span>{dict.nav.localProgress}</span>
            {completedCount > 0 ? (
              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  if (window.confirm(dict.nav.resetConfirm)) {
                    resetProgress();
                  }
                }}
              >
                {dict.nav.reset}
              </button>
            ) : null}
          </div>
        </aside>

        <main className="main">{children}</main>
      </div>
    </>
  );
}
