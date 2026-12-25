// The schema of site.json. Foundry edits that file from the dashboard: a value it gets wrong stops the build here.
import { z } from "astro/zod";
import raw from "./site.json";

const localized = z.object({ fr: z.string().min(1), nl: z.string().optional(), en: z.string().optional() });
const e164 = z.string().regex(/^\+\d{8,15}$/, "numéro au format international, chiffres seulement : +32470123456");
const day = z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "heure au format 08:30");
const url = z.url();

export const factsSchema = z
  .object({
    version: z.literal(1),
    /** Paths of the values still invented for the mockup: a production build refuses them. */
    fake: z.array(z.string()),
    name: z.string().min(1),
    phone: e164,
    whatsapp: e164.nullable(),
    email: z.email(),
    address: z.object({
      street: z.string().min(1),
      postalCode: z.string().regex(/^\d{4}$/),
      city: localized,
      country: z.string().length(2),
      /** Shown on the site and in JSON-LD only when the customer can visit. */
      public: z.boolean(),
    }),
    legal: z.object({
      owner: z.string().min(1),
      form: localized,
      companyNumber: z.string().regex(/^\d{4}\.\d{3}\.\d{3}$/, "numéro BCE au format 0123.456.789"),
      vatNumber: z.string().regex(/^BE \d{4}\.\d{3}\.\d{3}$/, "TVA au format BE 0123.456.789"),
    }),
    /** Communes served. A commune × service page exists only when a text for it is in src/content/local. */
    communes: z
      .array(
        z.object({ id: z.string().regex(/^[a-z0-9-]+$/), name: localized, postalCode: z.string().regex(/^\d{4}$/) }),
      )
      .min(1),
    /** Communes outside the Brussels Region also served, named in a sentence under the map. */
    nearby: z.array(z.object({ name: localized, postalCode: z.string().regex(/^\d{4}$/) })),
    /** How the area is said in a sentence. Brussels area only: never "partout en Belgique". */
    area: localized,
    /** Shown next to the call button. Only what the client confirmed. Null to hide. */
    availability: localized.nullable(),
    hours: z.array(z.object({ days: z.array(day).min(1), opens: time, closes: time })),
    /** Online booking page, or null. */
    booking: url.nullable(),
    /** "From" prices with VAT, in euros, by service id. Shown only for the services listed. */
    prices: z.record(z.string(), z.number().positive()),
    /** Google review form ("Demander des avis" link). Null until the profile is verified: /review then goes home. */
    googleReviewUrl: url.nullable(),
    /** Google rating as shown on the profile, with the date it was read. Never in JSON-LD. Null to hide. */
    rating: z
      .object({ value: z.number().min(1).max(5), count: z.number().int().positive(), readOn: z.iso.date(), url })
      .nullable(),
    socials: z.object({ facebook: z.string(), instagram: z.string(), linkedin: z.string() }),
  })
  .strict();

export type Facts = z.infer<typeof factsSchema>;

function load(): Facts {
  const parsed = factsSchema.safeParse(raw);
  if (parsed.success) return parsed.data;
  const lines = parsed.error.issues.map((i) => `  ${i.path.join(".")} : ${i.message}`);
  throw new Error(`src/data/site.json n'est pas valide :\n${lines.join("\n")}`);
}

export const facts = load();
