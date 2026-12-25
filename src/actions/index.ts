import { ActionError, defineAction } from "astro:actions";
import { getEntry } from "astro:content";
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { z } from "astro/zod";
import { Resend } from "resend";
import { site, type Locale } from "../data/site";
import { businessEmail, customerEmail } from "../emails/contact";
import { businessDevisEmail, customerDevisEmail } from "../emails/devis";
import { ordre, type ServiceId } from "../sections/accueil/services";
import { preview } from "../lib/env";

const resend = new Resend(RESEND_API_KEY);

// Error messages are keys of ui[locale].errors: the page shows them in its own language.
const optionalText = z.string().trim().max(200).nullish();

// Quote form: the browser shrinks each photo before sending (src/sections/accueil/envoi.ts), so 3 MB is generous.
const PHOTOS_MAX = 8;
const PHOTO_MAX_BYTES = 3 * 1024 * 1024;
const emailPattern = z.email();
const phonePattern = /^[+\d][\d\s./()-]{7,}$/;

export const server = {
  devis: defineAction({
    accept: "form",
    input: z.object({
      services: z.array(z.enum(ordre as [string, ...string[]])).min(1, "services"),
      name: z.string({ error: "name" }).trim().min(1, "name").max(120, "name"),
      // One field takes a phone number or an e-mail address.
      joindre: z
        .string({ error: "joindre" })
        .trim()
        .max(200, "joindre")
        .refine((v) => emailPattern.safeParse(v).success || phonePattern.test(v), "joindre"),
      commune: z.string({ error: "commune" }).trim().min(2, "commune").max(120, "commune"),
      date: z.iso.date().nullish(),
      message: z.string().trim().max(5000, "message").nullish(),
      photos: z
        .array(z.instanceof(File))
        .max(PHOTOS_MAX, "photos")
        .refine((list) => list.every((p) => p.type.startsWith("image/") && p.size <= PHOTO_MAX_BYTES), "photos")
        .default([]),
      // The language of the page the request came from: the visitor's confirmation is written in it.
      langue: z.enum(["fr", "nl", "en"]).catch("fr"),
      // Honeypot: hidden field, real visitors leave it empty.
      website: z.string().max(0, "spam").nullish(),
    }),
    handler: async (input) => {
      // A mockup never sends anything.
      if (preview) return { ok: true };
      const isEmail = emailPattern.safeParse(input.joindre).success;
      const request = {
        services: input.services as ServiceId[],
        langue: input.langue as Locale,
        name: input.name,
        email: isEmail ? input.joindre : null,
        phone: isEmail ? null : input.joindre,
        commune: input.commune,
        date: input.date ?? null,
        message: input.message || null,
        photos: input.photos.length,
      };
      const attachments = await Promise.all(
        input.photos.map(async (p, i) => ({
          filename: `photo-${i + 1}.${p.type === "image/png" ? "png" : "jpg"}`,
          content: Buffer.from(await p.arrayBuffer()),
        })),
      );

      // 1. The request for Trousso. This one must succeed.
      const { error } = await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        ...(request.email ? { replyTo: request.email } : {}),
        ...businessDevisEmail(request),
        attachments,
      });
      if (error) {
        console.error("Quote request failed", error);
        throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "send" });
      }

      // 2. The visitor's confirmation, only when they gave an e-mail address. Trousso already has the request, so a
      //    failure here must not fail it.
      if (request.email) {
        const confirmation = await resend.emails.send({
          from: CONTACT_FROM_EMAIL,
          to: request.email,
          replyTo: CONTACT_TO_EMAIL,
          ...customerDevisEmail(request),
        });
        if (confirmation.error) console.error("Quote confirmation failed", confirmation.error);
      }
      return { ok: true };
    },
  }),
  contact: defineAction({
    accept: "form",
    input: z.object({
      locale: z.enum(site.languages as [Locale, ...Locale[]]),
      name: z.string({ error: "name" }).trim().min(1, "name").max(120, "name"),
      email: z.email({ error: "email" }),
      phone: optionalText.refine((value) => !value || /^[+\d][\d\s./-]{7,}$/.test(value), { message: "phone" }),
      service: optionalText,
      message: z.string({ error: "messageShort" }).trim().min(10, "messageShort").max(5000, "messageLong"),
      // Honeypot: hidden field, real visitors leave it empty.
      website: z.string().max(0, "spam").nullish(),
    }),
    handler: async ({ locale, name, email, phone, service, message }) => {
      const entry = service ? await getEntry("services", `${locale}/${service}`) : undefined;
      const answer = { service: entry ? service! : "autre" };
      // A mockup never writes to the business it imitates.
      if (preview) return answer;
      const request = { locale, name, email, phone, message, serviceLabel: entry?.data.title ?? null };

      // 1. Notify the business. This one must succeed.
      const { error } = await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        ...businessEmail(request),
      });
      if (error) {
        console.error("Contact notification failed", error);
        throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "send" });
      }

      // 2. Confirm to the visitor, in the page's language. The business already has the message, so a failure here
      //    must not fail the request.
      const confirmation = await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: email,
        replyTo: CONTACT_TO_EMAIL,
        ...customerEmail(request),
      });
      if (confirmation.error) console.error("Contact confirmation failed", confirmation.error);

      return answer;
    },
  }),
};
