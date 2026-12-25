// The two e-mails of the quote form: the request for Trousso (photos attached) and, when the visitor gave an e-mail
// address, the confirmation sent to them. Trousso reads the request in French; the visitor's confirmation is written in
// the language of the page they sent it from.
import { contactLinks, site, type Locale } from "../data/site";
import { localeMeta } from "../i18n/config";
import { textes } from "../i18n/textes";
import { frenchSpacing } from "../lib/typography";
import { servicesDe, type ServiceId } from "../sections/accueil/services";
import { button, details, esc, layout, multiline, paragraph, quote } from "./layout";

export interface DevisRequest {
  services: ServiceId[];
  langue: Locale;
  name: string;
  email: string | null;
  phone: string | null;
  commune: string;
  date: string | null;
  message: string | null;
  photos: number;
}

const f = (text: string) => frenchSpacing(text, "fr");

const longDate = (iso: string, l: Locale) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(localeMeta[l].intl, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const noms = (ids: ServiceId[], l: Locale) =>
  servicesDe(l)
    .filter((s) => ids.includes(s.id))
    .map((s) => s.court);

const libelles = textes({
  fr: { services: "Services", commune: "Commune", date: "Date", sansDate: "Pas de date" },
  nl: { services: "Diensten", commune: "Gemeente", date: "Datum", sansDate: "Geen datum" },
  en: { services: "Services", commune: "Municipality", date: "Date", sansDate: "No date" },
});

function rows(r: DevisRequest, l: Locale): [string, string][] {
  const m = libelles[l];
  return [
    [m.services, noms(r.services, l).join(", ")],
    [m.commune, r.commune],
    [m.date, r.date ? longDate(r.date, l) : m.sansDate],
  ];
}

export function businessDevisEmail(r: DevisRequest) {
  const services = noms(r.services, "fr").join(" + ");
  const contact: [string, string][] = [
    ["Nom", esc(r.name)],
    r.phone ? ["Téléphone", `<a href="tel:${esc(r.phone.replace(/[^\d+]/g, ""))}">${esc(r.phone)}</a>`] : null,
    r.email ? ["E-mail", `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`] : null,
  ].filter((row): row is [string, string] => row !== null);
  const buttons = [
    r.phone ? button("Appeler", `tel:${r.phone.replace(/[^\d+]/g, "")}`) : "",
    r.email ? button("Répondre par e-mail", `mailto:${r.email}`, r.phone ? "light" : "primary") : "",
  ].join("");
  const photos = r.photos
    ? `${r.photos} photo${r.photos > 1 ? "s" : ""} en pièce${r.photos > 1 ? "s" : ""} jointe${r.photos > 1 ? "s" : ""}.`
    : "Pas de photo.";
  return {
    subject: `Demande de devis, ${services}, ${r.commune}, ${r.name}`,
    html: layout({
      locale: "fr",
      preheader: esc(`${r.name}, ${services}, ${r.commune}`),
      title: "Nouvelle demande de devis",
      body: [
        paragraph(esc(`${r.name} a envoyé une demande depuis le site.`)),
        details([
          ...contact,
          ...rows(r, "fr").map(([l, v]): [string, string] => [l, esc(v)]),
          ...(r.langue === "fr" ? [] : ([["Langue", localeMeta[r.langue].label]] as [string, string][])),
        ]),
        r.message ? quote(multiline(r.message)) : "",
        paragraph(`<span style="font-size:14px">${esc(f(photos))}</span>`),
        `<div style="margin-top:24px">${buttons}</div>`,
        r.email
          ? paragraph(
              `<span style="font-size:14px">${esc(f("Répondre à cet e-mail écrit directement au client. Une confirmation lui a été envoyée."))}</span>`,
            )
          : paragraph(
              `<span style="font-size:14px">${esc(f("Le client n'a donné qu'un téléphone : il n'a pas reçu de confirmation par e-mail."))}</span>`,
            ),
      ].join(""),
    }),
    text: [
      "Nouvelle demande de devis",
      "",
      `Nom : ${r.name}`,
      r.phone ? `Téléphone : ${r.phone}` : null,
      r.email ? `E-mail : ${r.email}` : null,
      ...rows(r, "fr").map(([l, v]) => `${l} : ${v}`),
      r.langue === "fr" ? null : `Langue : ${localeMeta[r.langue].label}`,
      "",
      r.message ?? "",
      "",
      photos,
    ]
      .filter((line) => line !== null)
      .map((line) => f(line!))
      .join("\n"),
  };
}

const client = textes({
  fr: {
    sujet: "Nous avons bien reçu votre demande de devis",
    titre: "Nous avons bien reçu votre demande",
    bonjour: (p: string) => `Bonjour ${p},`,
    preheader: (p: string) => `Merci ${p}, votre devis arrive sous 24\u00a0h.`,
    intro:
      "Merci pour votre demande. Nous étudions ce qu'il y a à faire et vous envoyons un devis écrit sous 24\u00a0h. S'il nous manque une information, nous vous appelons ou vous écrivons d'abord.",
    demande: "Votre demande :",
    appeler: (n: string) => `Appeler le ${n}`,
    ajouter: "Pour ajouter une photo ou une précision, répondez simplement à cet e-mail.",
    note: "Vous recevez cet e-mail car vous avez demandé un devis sur trousso.be.",
  },
  nl: {
    sujet: "We hebben uw offerteaanvraag goed ontvangen",
    titre: "We hebben uw aanvraag goed ontvangen",
    bonjour: (p: string) => `Beste ${p},`,
    preheader: (p: string) => `Bedankt ${p}, uw offerte volgt binnen 24 uur.`,
    intro:
      "Bedankt voor uw aanvraag. We bekijken wat er moet gebeuren en sturen u binnen 24 uur een schriftelijke offerte. Ontbreekt er nog informatie, dan bellen of mailen we u eerst.",
    demande: "Uw aanvraag:",
    appeler: (n: string) => `Bel ${n}`,
    ajouter: "Wilt u nog een foto of extra uitleg toevoegen? Beantwoord dan gewoon deze e-mail.",
    note: "U ontvangt deze e-mail omdat u een offerte hebt aangevraagd op trousso.be.",
  },
  en: {
    sujet: "We have received your quote request",
    titre: "We have received your request",
    bonjour: (p: string) => `Hello ${p},`,
    preheader: (p: string) => `Thank you ${p}, your quote is on its way within 24 hours.`,
    intro:
      "Thank you for your request. We are looking at what needs doing and will send you a written quote within 24 hours. If anything is missing, we will call or email you first.",
    demande: "Your request:",
    appeler: (n: string) => `Call ${n}`,
    ajouter: "To add a photo or more details, simply reply to this email.",
    note: "You are receiving this email because you asked for a quote on trousso.be.",
  },
});

export function customerDevisEmail(r: DevisRequest) {
  const l = r.langue;
  const m = client[l];
  const g = (text: string) => frenchSpacing(text, l);
  const first = r.name.split(/\s+/)[0];
  return {
    subject: g(m.sujet),
    html: layout({
      locale: l,
      preheader: esc(g(m.preheader(first))),
      title: g(m.titre),
      body: [
        paragraph(esc(g(m.bonjour(first)))),
        paragraph(esc(g(m.intro))),
        paragraph(`<strong>${esc(g(m.demande))}</strong>`),
        details(rows(r, l).map(([k, v]): [string, string] => [k, esc(g(v))])),
        r.message ? quote(multiline(r.message)) : "",
        `<div style="margin-top:24px">${button(esc(m.appeler(site.phone.display)), contactLinks.phone)}</div>`,
        paragraph(esc(g(m.ajouter))),
      ].join(""),
      note: esc(g(m.note)),
    }),
    text: [
      g(m.bonjour(first)),
      "",
      g(m.intro),
      "",
      g(m.demande),
      ...rows(r, l).map(([k, v]) => (l === "fr" ? f(`${k} : ${v}`) : `${k}: ${v}`)),
      r.message ? `\n${r.message}` : "",
      "",
      g(m.ajouter),
      site.phone.display,
      "",
      site.name,
    ].join("\n"),
  };
}
