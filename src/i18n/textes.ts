// Pure helpers, safe in browser scripts: they import no site data.
import type { Locale } from "../data/site";

/** The same text in the three languages. A missing language fails `astro check`. */
export const textes = <T>(t: { fr: T; nl: NoInfer<T>; en: NoInfer<T> }): Record<Locale, T> => t;

export const intl: Record<Locale, string> = { fr: "fr-BE", nl: "nl-BE", en: "en-GB" };

/** "" for French, "/nl" and "/en" for the others. */
export const prefixe = (l: Locale) => (l === "fr" ? "" : `/${l}`);

/** Prices: "1 234 €" in French, "€ 1.234" in Dutch, "€1,234" in English, never cut. */
export const euros = (n: number, l: Locale) =>
  new Intl.NumberFormat(intl[l], { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
    .format(n)
    .replace(/\s/g, "\u00a0");

export const dateLongue = (d: Date, l: Locale) =>
  d.toLocaleDateString(intl[l], { day: "numeric", month: "long", year: "numeric" });
