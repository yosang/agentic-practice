export type Locale = "no" | "en";

export const LOCALE_COOKIE = "agentic-locale";

const NORDIC_LANGS = new Set(["nb", "nn", "no", "da", "sv"]);

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return "no";
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "no";
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export function localizeHref(path: string, locale: Locale): string {
  const clean = stripLocalePrefix(path.startsWith("/") ? path : `/${path}`);
  if (locale === "no") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  return localizeHref(pathname, target);
}

/**
 * Parses an HTTP Accept-Language header and returns "en" if the user prefers
 * English (or any non-Nordic language) ahead of Norwegian/Danish/Swedish.
 * Defaults to "no" when the header is missing or empty.
 */
export function detectPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage || !acceptLanguage.trim()) {
    return "no";
  }

  const weighted = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag.trim().toLowerCase();
      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split("=");
        if (k === "q" && v) {
          const parsed = Number.parseFloat(v);
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { tag, q, index };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const entry of weighted) {
    const primary = entry.tag.split("-")[0];
    if (NORDIC_LANGS.has(primary)) return "no";
    if (primary === "en") return "en";
  }

  // Non-Nordic browser without explicit Norwegian preference gets English
  return "en";
}
