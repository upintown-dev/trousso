import { defaultLocale, site, type Locale } from "../data/site";

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; label: string; intl: string }> = {
  fr: { htmlLang: "fr-BE", ogLocale: "fr_BE", label: "Français", intl: "fr-BE" },
  nl: { htmlLang: "nl-BE", ogLocale: "nl_BE", label: "Nederlands", intl: "nl-BE" },
  en: { htmlLang: "en", ogLocale: "en_GB", label: "English", intl: "en-GB" },
};

export const locales: readonly Locale[] = site.languages;

export const isEnabledLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/** "" for the default language, "/nl" for the others. */
export const localePrefix = (locale: Locale) => (locale === defaultLocale ? "" : `/${locale}`);

export const localeFromPath = (pathname: string): Locale => {
  const first = pathname.split("/")[1];
  return isEnabledLocale(first) && first !== defaultLocale ? first : defaultLocale;
};
