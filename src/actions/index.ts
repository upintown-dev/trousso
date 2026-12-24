import { ActionError, defineAction } from "astro:actions";
import { getEntry } from "astro:content";
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { z } from "astro/zod";
import { Resend } from "resend";
import { site, type Locale } from "../data/site";
import { businessEmail, customerEmail } from "../emails/contact";
import { preview } from "../lib/env";

const resend = new Resend(RESEND_API_KEY);

// Error messages are keys of ui[locale].errors: the page shows them in its own language.
const optionalText = z.string().trim().max(200).nullish();

export const server = {
  contact: defineAction({
    accept: "form",
    input: z.object({
      locale: z.enum(site.languages as [Locale, ...Locale[]]),
      name: z.string({ error: "name" }).trim().min(1, "name").max(120, "name"),
      email: z.email({ error: "email" }),
      phone: optionalText.refine((value) => !value || /^[+\d][\d\s./-]{7,}$/.test(value), { message: "phone" }),
      whatsapp: z.literal("on").nullish(),
      service: optionalText,
      message: z.string({ error: "messageShort" }).trim().min(10, "messageShort").max(5000, "messageLong"),
      // Honeypot: hidden field, real visitors leave it empty.
      website: z.string().max(0, "spam").nullish(),
    }),
    handler: async ({ locale, name, email, phone, whatsapp, service, message }) => {
      const entry = service ? await getEntry("services", `${locale}/${service}`) : undefined;
      const answer = { service: entry ? service! : "autre" };
      // A mockup never writes to the business it imitates.
      if (preview) return answer;
      const request = {
        locale,
        name,
        email,
        phone,
        whatsapp: whatsapp === "on",
        message,
        serviceLabel: entry?.data.title ?? null,
      };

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
