import en, { type Dictionary } from "./en";
import es from "./es";

// keep in sync with `i18n.locales` in astro.config.mjs
const dictionaries = { en, es };

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];
export const defaultLocale: Locale = "en";

export function toLocale(value: string | undefined): Locale {
  return locales.find((locale) => locale === value) ?? defaultLocale;
}

/** texts for a language: `const t = getDictionary(Astro.currentLocale)` */
export function getDictionary(locale: string | undefined): Dictionary {
  return dictionaries[toLocale(locale)];
}

/** "/es/projects/x" -> "projects/x" */
export function stripLocale(pathname: string): string {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  if (!first) return "";
  return (locales as string[]).includes(first)
    ? rest.join("/")
    : [first, ...rest].join("/");
}
