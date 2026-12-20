// The only place for business data. Pages, emails, JSON-LD, the sitemap and astro.config.mjs all read from here.
// MOCKUP DATA: every value marked FAKE must be confirmed by Trousso before the site goes live.

export type Locale = "fr" | "nl" | "en";

/** Text in every language the site may enable. Only `fr` is required. */
export type Localized<T = string> = { fr: T } & Partial<Record<Exclude<Locale, "fr">, T>>;

export interface Commune {
  /** Stable id, used in content files (`commune: ixelles`). */
  id: string;
  name: Localized;
  postalCode: string;
}

export interface Review {
  /** Real quotes only, copied from Google with the author's first name. Never invented or reworded. */
  author: string;
  text: string;
  /** ISO date of the review on Google. */
  date: string;
}

const PHONE = "+32470000000"; // FAKE: international format, digits only after the +

export const site = {
  name: "Trousso",
  /** Short line under the name, used in titles and the footer. */
  tagline: {
    fr: "Logements remis en état à Bruxelles",
  } satisfies Localized,
  description: {
    fr: "Vidage, nettoyage complet et jardin : Trousso remet votre logement en état avant une location ou une vente. Un contact, un devis, un rapport photo.",
  } satisfies Localized,
  /** The home page's <h1> and the line under it. */
  headline: {
    fr: "Votre logement remis en état, prêt à louer ou à vendre",
  } satisfies Localized,
  intro: {
    fr: "Vous nous confiez les clés. Vidage, nettoyage complet, jardin : un seul contact, un seul devis, un rapport photo à la fin.",
  } satisfies Localized,
  /** Availability shown next to the call button. Only what the client confirmed, never assumed. Null to hide. */
  availability: {
    fr: "Du lundi au vendredi, 8 h à 18 h",
  } as Localized | null,
  /** schema.org types for JSON-LD, most specific first. */
  schemaType: "HomeAndConstructionBusiness",
  trades: { fr: ["Vidage de logement", "Nettoyage de logement", "Entretien de jardin"] } satisfies Localized<string[]>,

  /** Languages served, the first one is the default (no URL prefix). Remove one to switch it off. */
  languages: ["fr"] as Locale[],

  phone: { display: "+32 470 00 00 00", e164: PHONE },
  whatsapp: {
    number: PHONE,
    message: {
      fr: "Bonjour, je souhaite un devis pour ",
    } as Localized,
  },
  email: "contact@example.com", // FAKE
  address: {
    street: "Rue de l'Exemple 1", // FAKE
    postalCode: "1000",
    city: { fr: "Bruxelles" } satisfies Localized,
    country: "BE",
    /** Shown on the site and in JSON-LD only when the customer can visit. */
    public: false,
  },
  legal: {
    owner: "Trousso", // FAKE
    form: {
      fr: "Société à responsabilité limitée",
    } satisfies Localized,
    companyNumber: "0000.000.000", // FAKE BCE / KBO number
    vatNumber: "BE 0000.000.000", // FAKE
    host: {
      name: "Hetzner Online GmbH",
      address: "Industriestr. 25, 91710 Gunzenhausen, Germany",
      url: "https://www.hetzner.com",
    },
    noticeUpdated: "2026-12-14",
    privacyUpdated: "2026-12-14",
  },

  /** Communes served. A commune × service page exists only when a text for it is in src/content/local. */
  communes: [
    // FAKE: area to confirm
    { id: "bruxelles", name: { fr: "Bruxelles" }, postalCode: "1000" },
    { id: "ixelles", name: { fr: "Ixelles" }, postalCode: "1050" },
    { id: "uccle", name: { fr: "Uccle" }, postalCode: "1180" },
    { id: "waterloo", name: { fr: "Waterloo" }, postalCode: "1410" },
    { id: "wavre", name: { fr: "Wavre" }, postalCode: "1300" },
  ] as Commune[],
  /** How the area is said in a sentence. Brussels area only: never "partout en Belgique". */
  area: {
    fr: "à Bruxelles et en Brabant wallon",
  } satisfies Localized,

  /** Opening hours: schema.org day names for JSON-LD, a label per language for the site. */
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
      label: {
        fr: "Du lundi au vendredi, 8 h à 18 h",
      } satisfies Localized,
    },
  ],

  /** Google review link (short "g.page/r/.../review" link from the Business Profile). /review redirects here. */
  googleReviewUrl: "https://g.page/r/EXEMPLE/review", // FAKE
  /** Google rating as shown on the profile, with the date it was read. Shown on the site, never in JSON-LD. Null to hide. */
  rating: null as { value: number; count: number; readOn: string; url: string } | null,
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
  /** Real Google reviews to quote. Leave empty to hide the section. Never ratings or invented quotes. */
  reviews: [] as Review[],
} as const;

export const contactLinks = {
  phone: `tel:${site.phone.e164}`,
  email: `mailto:${site.email}`,
  whatsapp: (locale: Locale) =>
    `https://wa.me/${site.whatsapp.number.slice(1)}?text=${encodeURIComponent(site.whatsapp.message[locale] ?? site.whatsapp.message.fr)}`,
};

export const defaultLocale: Locale = site.languages[0];

/** The value for a language, falling back to French. */
export const t = <T>(value: Localized<T>, locale: Locale): T => value[locale] ?? value.fr;
