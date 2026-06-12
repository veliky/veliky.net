export const locales = ["en", "ru", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Path prefix for a locale relative to the site root. en has none. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/**
 * Build the path for a given page in a given locale.
 * `page` is the locale-agnostic path, e.g. '/' or '/photos'.
 */
export function localizedPath(locale: Locale, page = "/"): string {
  const prefix = localePrefix(locale);
  if (page === "/") return prefix === "" ? "/" : `${prefix}/`;
  return `${prefix}${page}`;
}
