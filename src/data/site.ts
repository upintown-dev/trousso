// The only place for business data. Pages, emails, JSON-LD, the sitemap and astro.config.mjs all read from here.
// EXAMPLE DATA: "Exemple Plomberie" is a fake business. Replace every value before a client site goes live.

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
  name: "Exemple Plomberie", // FAKE
  /** Short line under the name, used in titles and the footer. */
  tagline: { fr: "Plombier à Bruxelles", nl: "Loodgieter in Brussel", en: "Plumber in Brussels" } satisfies Localized,
  description: {
    fr: "Plombier à Bruxelles : débouchage, fuites, chauffe-eau. Intervention rapide dans les communes du sud de Bruxelles, devis gratuit.",
    nl: "Loodgieter in Brussel: ontstopping, lekken, boilers. Snelle interventie in het zuiden van Brussel, gratis offerte.",
    en: "Plumber in Brussels: unblocking, leaks, water heaters. Fast call-outs in the south of Brussels, free quote.",
  } satisfies Localized,
  /** The home page's <h1> and the line under it. */
  headline: {
    fr: "Votre plombier à Bruxelles, joignable tout de suite",
    nl: "Uw loodgieter in Brussel, meteen bereikbaar",
    en: "Your plumber in Brussels, reachable right away",
  } satisfies Localized,
  intro: {
    fr: "Fuite, WC bouché, plus d'eau chaude : appelez, nous vous disons au téléphone quand nous pouvons passer. (Texte d'exemple)",
    nl: "Lek, verstopt toilet, geen warm water: bel ons, we zeggen u meteen wanneer we kunnen langskomen. (Voorbeeldtekst)",
    en: "Leak, blocked toilet, no hot water: call and we tell you on the phone when we can come. (Example text)",
  } satisfies Localized,
  /** Availability shown next to the call button. Only what the client confirmed, never assumed. Null to hide. */
  availability: {
    fr: "Du lundi au samedi, 8 h à 20 h",
    nl: "Maandag tot zaterdag, 8 tot 20 uur",
    en: "Monday to Saturday, 8 am to 8 pm",
  } as Localized | null,
  /** schema.org types for JSON-LD, most specific first. */
  schemaType: "Plumber",
  trades: { fr: ["Plombier"], nl: ["Loodgieter"], en: ["Plumber"] } satisfies Localized<string[]>,

  /** Languages served, the first one is the default (no URL prefix). Remove one to switch it off. */
  languages: ["fr", "nl", "en"] as Locale[],

  phone: { display: "+32 470 00 00 00", e164: PHONE },
  whatsapp: {
    number: PHONE,
    message: {
      fr: "Bonjour, je souhaite un devis pour ",
      nl: "Hallo, ik wil graag een offerte voor ",
      en: "Hello, I would like a quote for ",
    } satisfies Localized,
  },
  email: "contact@example.com", // FAKE
  address: {
    street: "Rue de l'Exemple 1", // FAKE
    postalCode: "1000",
    city: { fr: "Bruxelles", nl: "Brussel", en: "Brussels" } satisfies Localized,
    country: "BE",
    /** Shown on the site and in JSON-LD only when the customer can visit. */
    public: false,
  },
  legal: {
    owner: "Exemple SRL", // FAKE
    form: {
      fr: "Société à responsabilité limitée",
      nl: "Besloten vennootschap",
      en: "Private limited company",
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
    { id: "ixelles", name: { fr: "Ixelles", nl: "Elsene", en: "Ixelles" }, postalCode: "1050" },
    { id: "uccle", name: { fr: "Uccle", nl: "Ukkel", en: "Uccle" }, postalCode: "1180" },
    { id: "forest", name: { fr: "Forest", nl: "Vorst", en: "Forest" }, postalCode: "1190" },
  ] satisfies Commune[],
  /** How the area is said in a sentence. Brussels area only: never "partout en Belgique". */
  area: {
    fr: "à Bruxelles et dans les communes voisines",
    nl: "in Brussel en de omliggende gemeenten",
    en: "in Brussels and nearby municipalities",
  } satisfies Localized,

  /** Opening hours: schema.org day names for JSON-LD, a label per language for the site. */
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
      label: {
        fr: "Du lundi au vendredi, 8 h à 18 h",
        nl: "Maandag tot vrijdag, 8 tot 18 uur",
        en: "Monday to Friday, 8 am to 6 pm",
      } satisfies Localized,
    },
  ],

  /** Google review link (short "g.page/r/.../review" link from the Business Profile). /review redirects here. */
  googleReviewUrl: "https://g.page/r/EXEMPLE/review", // FAKE
  /** Google rating as shown on the profile, with the date it was read. Shown on the site, never in JSON-LD. Null to hide. */
  rating: {
    value: 4.8, // FAKE
    count: 57, // FAKE
    readOn: "2026-12-14",
    url: "https://www.google.com/maps", // FAKE: the Google Maps listing
  } as { value: number; count: number; readOn: string; url: string } | null,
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
