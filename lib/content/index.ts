import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "./site-config";
import { enContent } from "./en";
import { idContent } from "./id";
import type { Locale, SiteContent } from "./types";

const CONTENT_MAP: Record<Locale, SiteContent> = {
  id: idContent,
  en: enContent,
};

export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getContent(locale: Locale = DEFAULT_LOCALE): SiteContent {
  return CONTENT_MAP[locale] ?? CONTENT_MAP[DEFAULT_LOCALE];
}

export { DEFAULT_LOCALE, SUPPORTED_LOCALES };
export type * from "./types";
