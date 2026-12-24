// The two e-mails of the contact form. The business notification is in the site's default language and says which
// language the visitor used; the confirmation goes out in the language of the page the visitor wrote from.
import { contactLinks, defaultLocale, site, type Locale } from "../data/site";
import { localeMeta } from "../i18n/config";
import { frenchSpacing } from "../lib/typography";
import { button, details, esc, layout, multiline, paragraph, quote } from "./layout";

export interface ContactRequest {
  locale: Locale;
  name: string;
  email: string;
  phone?: string | null;
  whatsapp?: boolean;
  serviceLabel: string | null;
  message: string;
}

const copy = {
  fr: {
    newTitle: "Nouvelle demande",
    newIntro: (name: string) => `${name} a envoyé une demande depuis le site.`,
    name: "Nom",
    email: "E-mail",
    phone: "Téléphone",
    whatsapp: "WhatsApp",
    whatsappYes: "Accepte une réponse sur WhatsApp",
    whatsappNo: "Non demandé",
    service: "Service",
    language: "Langue",
    none: "Non renseigné",
    other: "Autre demande",
    reply: "Répondre par e-mail",
    call: "Appeler",
    replyNote: "Répondre à cet e-mail écrit directement au visiteur. Une confirmation lui a été envoyée.",
    thanksTitle: "Nous avons bien reçu votre demande",
    thanksIntro: (first: string) => `Merci ${first}, nous revenons vers vous rapidement.`,
    hello: (first: string) => `Bonjour ${first},`,
    thanksBody: `Merci d'avoir contacté ${site.name}. Nous étudions votre demande et revenons vers vous rapidement.`,
    yourRequest: "Votre demande :",
    faster: "Pour une demande urgente, appelez-nous directement.",
    callUs: (n: string) => `Appeler le ${n}`,
    note: "Vous recevez cet e-mail car vous avez envoyé une demande sur notre site.",
  },
  nl: {
    newTitle: "Nieuwe aanvraag",
    newIntro: (name: string) => `${name} stuurde een aanvraag via de site.`,
    name: "Naam",
    email: "E-mail",
    phone: "Telefoon",
    whatsapp: "WhatsApp",
    whatsappYes: "Aanvaardt een antwoord via WhatsApp",
    whatsappNo: "Niet gevraagd",
    service: "Dienst",
    language: "Taal",
    none: "Niet ingevuld",
    other: "Andere vraag",
    reply: "Antwoorden per e-mail",
    call: "Bellen",
    replyNote: "Een antwoord op deze e-mail gaat rechtstreeks naar de bezoeker.",
    thanksTitle: "We hebben uw aanvraag goed ontvangen",
    thanksIntro: (first: string) => `Bedankt ${first}, we nemen snel contact met u op.`,
    hello: (first: string) => `Hallo ${first},`,
    thanksBody: `Bedankt om ${site.name} te contacteren. We bekijken uw aanvraag en nemen snel contact met u op.`,
    yourRequest: "Uw aanvraag:",
    faster: "Is het dringend? Bel ons dan rechtstreeks.",
    callUs: (n: string) => `Bel ${n}`,
    note: "U ontvangt deze e-mail omdat u een aanvraag op onze site verstuurde.",
  },
  en: {
    newTitle: "New request",
    newIntro: (name: string) => `${name} sent a request from the website.`,
    name: "Name",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    whatsappYes: "Accepts a reply on WhatsApp",
    whatsappNo: "Not asked",
    service: "Service",
    language: "Language",
    none: "Not given",
    other: "Something else",
    reply: "Reply by email",
    call: "Call",
    replyNote: "Replying to this email writes directly to the visitor.",
    thanksTitle: "We received your request",
    thanksIntro: (first: string) => `Thank you ${first}, we will get back to you quickly.`,
    hello: (first: string) => `Hello ${first},`,
    thanksBody: `Thank you for contacting ${site.name}. We are looking at your request and will get back to you quickly.`,
    yourRequest: "Your request:",
    faster: "If it is urgent, call us directly.",
    callUs: (n: string) => `Call ${n}`,
    note: "You receive this email because you sent a request on our website.",
  },
} satisfies Record<Locale, unknown>;

export function businessEmail(r: ContactRequest) {
  const c = copy[defaultLocale];
  const f = (text: string) => frenchSpacing(text, defaultLocale);
  const service = r.serviceLabel ?? c.other;
  const language = localeMeta[r.locale].label;
  const buttons = [
    button(c.reply, `mailto:${r.email}`),
    r.phone ? button(c.call, `tel:${r.phone.replace(/[^\d+]/g, "")}`, "light") : "",
  ].join("");
  return {
    subject: `${c.newTitle}, ${service}, ${r.name} (${r.locale.toUpperCase()})`,
    html: layout({
      locale: defaultLocale,
      preheader: esc(`${r.name}, ${service}`),
      title: c.newTitle,
      body: [
        paragraph(esc(c.newIntro(r.name))),
        details([
          [c.name, esc(r.name)],
          [c.email, `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`],
          [c.phone, r.phone ? esc(r.phone) : c.none],
          ...(r.phone ? [[c.whatsapp, r.whatsapp ? c.whatsappYes : c.whatsappNo] as [string, string]] : []),
          [c.service, esc(service)],
          [c.language, language],
        ]),
        quote(multiline(r.message)),
        `<div style="margin-top:24px">${buttons}</div>`,
        paragraph(`<span style="font-size:14px">${f(c.replyNote)}</span>`),
      ].join(""),
    }),
    text: [
      c.newTitle,
      "",
      f(`${c.name}: ${r.name}`),
      f(`${c.email}: ${r.email}`),
      f(`${c.phone}: ${r.phone || c.none}`),
      ...(r.phone ? [f(`${c.whatsapp}: ${r.whatsapp ? c.whatsappYes : c.whatsappNo}`)] : []),
      f(`${c.service}: ${service}`),
      f(`${c.language}: ${language}`),
      "",
      r.message,
    ].join("\n"),
  };
}

export function customerEmail(r: ContactRequest) {
  const c = copy[r.locale];
  const f = (text: string) => frenchSpacing(text, r.locale);
  const first = r.name.split(" ")[0];
  return {
    subject: f(c.thanksTitle),
    html: layout({
      locale: r.locale,
      preheader: esc(f(c.thanksIntro(first))),
      title: f(c.thanksTitle),
      body: [
        paragraph(esc(f(c.hello(first)))),
        paragraph(esc(f(c.thanksBody))),
        paragraph(`<strong>${esc(f(c.yourRequest))}</strong>`),
        r.serviceLabel ? details([[esc(f(c.service)), esc(r.serviceLabel)]]) : "",
        quote(multiline(r.message)),
        `<div style="margin-top:24px">${button(esc(c.callUs(site.phone.display)), contactLinks.phone)}${site.whatsapp ? button("WhatsApp", contactLinks.whatsapp(r.locale)!, "light") : ""}</div>`,
        paragraph(esc(f(c.faster))),
      ].join(""),
      note: esc(f(c.note)),
    }),
    text: [
      f(c.hello(first)),
      "",
      f(c.thanksBody),
      "",
      f(c.yourRequest),
      r.message,
      "",
      f(c.faster),
      site.phone.display,
      "",
      site.name,
    ].join("\n"),
  };
}
