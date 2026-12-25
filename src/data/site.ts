// The only place pages, emails, JSON-LD and the sitemap read business data from. The facts themselves (phone, e-mail,
// address, hours, communes, prices…) are in site.json, which Foundry edits; the site's own words stay here.
// MOCKUP DATA: the values listed in site.json "fake" must be confirmed by Trousso before the site goes live.
import { facts } from "./facts";
import { hoursLabel, internationalPhone, nationalPhone } from "./format";

export type Locale = "fr" | "nl" | "en";

/** Text in every language the site may enable. Only `fr` is required. */
export type Localized<T = string> = { fr: T } & Partial<Record<Exclude<Locale, "fr">, T>>;

export type Commune = (typeof facts.communes)[number];

export interface Review {
  /** Real quotes only, copied from Google with the author's first name. Never invented or reworded. */
  author: string;
  text: string;
  /** ISO date of the review on Google. */
  date: string;
}

const localizedHours = (h: (typeof facts.hours)[number]): Localized => ({
  fr: hoursLabel(h, "fr"),
  nl: hoursLabel(h, "nl"),
  en: hoursLabel(h, "en"),
});

export const site = {
  name: facts.name,
  /** Short line under the name, used in titles and the footer. */
  tagline: {
    fr: "Logements remis en état à Bruxelles",
    nl: "Woningen opgeknapt in Brussel",
    en: "Homes made ready in Brussels",
  } satisfies Localized,
  description: {
    fr: "Vidage, nettoyage complet et jardin : Trousso remet votre logement en état avant une location ou une vente. Un contact, un devis, un rapport photo.",
    nl: "Ontruiming, grondige schoonmaak en tuin: Trousso maakt uw woning klaar voor verhuur of verkoop. Eén aanspreekpunt, één offerte, een fotoverslag.",
    en: "Clearance, deep cleaning and garden: Trousso gets your property ready to let or sell. One contact, one quote, a photo report.",
  } satisfies Localized,
  /** The home page's <h1> and the line under it. */
  headline: {
    fr: "Votre logement remis en état, prêt à louer ou à vendre",
    nl: "Uw woning opgeknapt, klaar om te verhuren of te verkopen",
    en: "Your property made ready to let or sell",
  } satisfies Localized,
  intro: {
    fr: "Vous nous confiez les clés. Vidage, nettoyage complet, jardin : un seul contact, un seul devis, un rapport photo à la fin.",
    nl: "U geeft ons de sleutels. Ontruiming, grondige schoonmaak, tuin: één aanspreekpunt, één offerte en een fotoverslag achteraf.",
    en: "You hand us the keys. Clearance, deep cleaning, garden: one contact, one quote, and a photo report at the end.",
  } satisfies Localized,
  availability: facts.availability as Localized | null,
  /** schema.org types for JSON-LD, most specific first. */
  schemaType: "HomeAndConstructionBusiness",
  trades: {
    fr: ["Vidage de logement", "Nettoyage de logement", "Entretien de jardin"],
    nl: ["Woningontruiming", "Schoonmaak van woningen", "Tuinonderhoud"],
    en: ["House clearance", "Property cleaning", "Garden maintenance"],
  } satisfies Localized<string[]>,

  /** Languages served, the first one is the default (no URL prefix). Remove one to switch it off. */
  languages: ["fr", "nl", "en"] as Locale[],

  phone: { display: nationalPhone(facts.phone), international: internationalPhone(facts.phone), e164: facts.phone },
  whatsapp: facts.whatsapp
    ? {
        number: facts.whatsapp,
        message: {
          fr: "Bonjour, je souhaite un devis pour ",
          nl: "Goedendag, ik wil graag een offerte voor ",
          en: "Hello, I would like a quote for ",
        } satisfies Localized,
      }
    : null,
  email: facts.email,
  address: facts.address,
  legal: {
    ...facts.legal,
    host: {
      name: "Hetzner Online GmbH",
      address: "Industriestr. 25, 91710 Gunzenhausen",
      url: "https://www.hetzner.com",
    },
    noticeUpdated: "2026-12-21",
    privacyUpdated: "2026-12-14",
    termsUpdated: "2026-12-21",
  },
  communes: facts.communes,
  nearby: facts.nearby,
  area: facts.area as Localized,
  hours: facts.hours.map((h) => ({ ...h, label: localizedHours(h) })),
  booking: facts.booking,
  /** "From" prices with VAT by service id. */
  prices: facts.prices,
  googleReviewUrl: facts.googleReviewUrl,
  rating: facts.rating,
  socials: facts.socials,
  /** Real Google reviews to quote. Leave empty to hide the section. Never ratings or invented quotes. */
  reviews: [] as Review[],
} as const;

export const contactLinks = {
  phone: `tel:${site.phone.e164}`,
  email: `mailto:${site.email}`,
  /** Null when the business has no WhatsApp: callers hide the button. */
  whatsapp: (locale: Locale): string | null =>
    site.whatsapp
      ? `https://wa.me/${site.whatsapp.number.slice(1)}?text=${encodeURIComponent(t(site.whatsapp.message, locale))}`
      : null,
};

export const defaultLocale: Locale = site.languages[0];

/** The value for a language, falling back to French. */
export const t = <T>(value: Localized<T>, locale: Locale): T => value[locale] ?? value.fr;
