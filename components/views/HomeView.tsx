import { CourseOverview } from "@/components/CourseOverview";
import { getCourseTree } from "@/lib/course";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const sections = getCourseTree(locale);
  const dict = getDictionary(locale);

  return (
    <article className="reading-stage">
      <h1 className="hero-title">{dict.home.title}</h1>
      <p className="hero-lead">
        {dict.home.leadBeforeLab} <code>lab/</code> {dict.home.leadBetween} <code>demo-app/</code>
        {dict.home.leadAfterDemo}
      </p>

      <CourseOverview sections={sections} locale={locale} />
    </article>
  );
}
