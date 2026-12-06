import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/lib/i18n";

export type LessonKind = "fagstoff" | "lab";

export interface LessonSummary {
  id: string;
  sectionSlug: string;
  lessonSlug: string;
  title: string;
  description: string;
  order: number;
  duration: string;
  kind: LessonKind;
}

export interface CourseSection {
  slug: string;
  title: string;
  summary: string;
  order: number;
  lessons: LessonSummary[];
}

export interface LessonDetail extends LessonSummary {
  sectionTitle: string;
  html: string;
  prev: LessonSummary | null;
  next: LessonSummary | null;
  isFallback: boolean;
}

const LESSONS_ROOT_NO = path.join(process.cwd(), "lessons");
const LESSONS_ROOT_EN = path.join(process.cwd(), "lessons-en");
const IMAGES_EN_DIR = path.join(process.cwd(), "public", "images", "en");

const FALLBACK_IMAGE_EXTS = [".png", ".jpg", ".jpeg", ".webp"];

marked.setOptions({
  gfm: true,
  breaks: false,
});

function readSectionMetaFile(metaPath: string) {
  if (!fs.existsSync(metaPath)) return null;
  return JSON.parse(fs.readFileSync(metaPath, "utf8")) as {
    title?: string;
    summary?: string;
    order?: number;
  };
}

function readSectionMeta(folderName: string, locale: Locale) {
  const noMeta = readSectionMetaFile(path.join(LESSONS_ROOT_NO, folderName, "meta.json"));
  const enMeta =
    locale === "en"
      ? readSectionMetaFile(path.join(LESSONS_ROOT_EN, folderName, "meta.json"))
      : null;

  return {
    title: enMeta?.title ?? noMeta?.title ?? folderName,
    summary: enMeta?.summary ?? noMeta?.summary ?? "",
    order: noMeta?.order ?? enMeta?.order ?? 99,
  };
}

function resolveLocalizedImageSrc(src: string, locale: Locale): string {
  if (locale !== "en") return src;
  if (!src.startsWith("/images/") || src.startsWith("/images/en/")) return src;

  const fileName = src.slice("/images/".length);
  if (!fileName || fileName.includes("/")) return src;

  const exactPath = path.join(IMAGES_EN_DIR, fileName);
  if (fs.existsSync(exactPath)) {
    return `/images/en/${fileName}`;
  }

  // Also accept same base name with a different common image extension (e.g. .png instead of .jpg)
  const parsed = path.parse(fileName);
  for (const ext of FALLBACK_IMAGE_EXTS) {
    if (ext === parsed.ext.toLowerCase()) continue;
    const altName = `${parsed.name}${ext}`;
    if (fs.existsSync(path.join(IMAGES_EN_DIR, altName))) {
      return `/images/en/${altName}`;
    }
  }

  return src;
}

function localizeHtml(rawHtml: string, locale: Locale): string {
  let html = rawHtml
    .replace(/<img (?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async" ')
    .replace(/<table(\s[^>]*)?>/g, '<div class="table-wrap"><table$1>')
    .replace(/<\/table>/g, "</table></div>");

  if (locale === "en") {
    // Automatically switch /images/<file> to /images/en/<file> when an English screenshot exists
    html = html.replace(
      /(<img\b[^>]*\bsrc=["'])(\/images\/[^"']+)(["'])/g,
      (_match, prefix: string, src: string, suffix: string) =>
        `${prefix}${resolveLocalizedImageSrc(src, locale)}${suffix}`
    );

    // Keep internal markdown links inside /en/
    html = html.replace(
      /(<a\b[^>]*\bhref=["'])(\/(?:lessons\/[^"']*|faq|begreper)?)(["'])/g,
      (_match, prefix: string, href: string, suffix: string) => {
        if (href.startsWith("/en")) return `${prefix}${href}${suffix}`;
        const localized = href === "/" ? "/en" : `/en${href}`;
        return `${prefix}${localized}${suffix}`;
      }
    );
  }

  return html;
}

export function getCourseTree(locale: Locale = "no"): CourseSection[] {
  if (!fs.existsSync(LESSONS_ROOT_NO)) {
    return [];
  }

  const dirs = fs
    .readdirSync(LESSONS_ROOT_NO, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const sections: CourseSection[] = dirs.map((folderName) => {
    const noSectionDir = path.join(LESSONS_ROOT_NO, folderName);
    const enSectionDir = path.join(LESSONS_ROOT_EN, folderName);
    const meta = readSectionMeta(folderName, locale);

    const files = fs
      .readdirSync(noSectionDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    const lessons: LessonSummary[] = files
      .map((file, index) => {
        const lessonSlug = file.replace(/\.md$/, "");
        const noPath = path.join(noSectionDir, file);
        const enPath = path.join(enSectionDir, file);
        const useEn = locale === "en" && fs.existsSync(enPath);

        const noData = matter(fs.readFileSync(noPath, "utf8")).data;
        const activeData = useEn ? matter(fs.readFileSync(enPath, "utf8")).data : noData;

        return {
          id: `${folderName}/${lessonSlug}`,
          sectionSlug: folderName,
          lessonSlug,
          title:
            typeof activeData.title === "string"
              ? activeData.title
              : typeof noData.title === "string"
                ? noData.title
                : lessonSlug,
          description:
            typeof activeData.description === "string"
              ? activeData.description
              : typeof noData.description === "string"
                ? noData.description
                : "",
          order: typeof noData.order === "number" ? noData.order : index + 1,
          duration:
            typeof activeData.duration === "string"
              ? activeData.duration
              : typeof noData.duration === "string"
                ? noData.duration
                : "10 min",
          kind: ((noData.kind as LessonKind) || "fagstoff") as LessonKind,
        };
      })
      .sort((a, b) => a.order - b.order);

    return {
      slug: folderName,
      title: meta.title,
      summary: meta.summary,
      order: meta.order,
      lessons,
    };
  });

  return sections.sort((a, b) => a.order - b.order);
}

export function getAllLessons(locale: Locale = "no"): LessonSummary[] {
  return getCourseTree(locale).flatMap((section) => section.lessons);
}

export function getLessonBySlug(
  sectionSlug: string,
  lessonSlug: string,
  locale: Locale = "no"
): LessonDetail | null {
  const sections = getCourseTree(locale);
  const section = sections.find((item) => item.slug === sectionSlug);
  if (!section) return null;

  const allLessons = sections.flatMap((item) => item.lessons);
  const currentIndex = allLessons.findIndex(
    (item) => item.sectionSlug === sectionSlug && item.lessonSlug === lessonSlug
  );
  if (currentIndex === -1) return null;

  const summary = allLessons[currentIndex];
  const noPath = path.join(LESSONS_ROOT_NO, sectionSlug, `${lessonSlug}.md`);
  const enPath = path.join(LESSONS_ROOT_EN, sectionSlug, `${lessonSlug}.md`);

  const hasEn = locale === "en" && fs.existsSync(enPath);
  const filePath = hasEn ? enPath : noPath;
  if (!fs.existsSync(filePath)) return null;

  const { content } = matter(fs.readFileSync(filePath, "utf8"));
  const rawHtml = marked.parse(content, { async: false });
  const html = localizeHtml(rawHtml, locale);

  return {
    ...summary,
    sectionTitle: section.title,
    html,
    prev: currentIndex > 0 ? allLessons[currentIndex - 1] : null,
    next: currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null,
    isFallback: locale === "en" && !hasEn,
  };
}
