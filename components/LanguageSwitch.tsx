"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALE_COOKIE, switchLocalePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

interface LanguageSwitchProps {
  locale: Locale;
  onSwitch?: () => void;
}

export function LanguageSwitch({ locale, onSwitch }: LanguageSwitchProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const dict = getDictionary(locale);

  function handleSelect(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = next === "en" ? "en" : "nb";
    onSwitch?.();
    router.push(switchLocalePath(pathname, next));
  }

  return (
    <div className="lang-switch" role="group" aria-label={dict.nav.languageSwitchAria}>
      <button
        type="button"
        className={`lang-btn ${locale === "no" ? "active" : ""}`}
        onClick={() => handleSelect("no")}
        aria-pressed={locale === "no"}
      >
        NO
      </button>
      <button
        type="button"
        className={`lang-btn ${locale === "en" ? "active" : ""}`}
        onClick={() => handleSelect("en")}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}
