import { en } from "./en";
import { no, type UiDictionary } from "./no";
import type { Locale } from "./index";

export type { UiDictionary };

export function getDictionary(locale: Locale): UiDictionary {
  return locale === "en" ? en : no;
}
