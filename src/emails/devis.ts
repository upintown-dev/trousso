// The two e-mails of the quote form: the request for Trousso (photos attached) and, when the visitor gave an e-mail
// address, the confirmation sent to them. French only, like the form.
import { contactLinks, site } from "../data/site";
import { frenchSpacing } from "../lib/typography";
import { button, details, esc, layout, multiline, paragraph, quote } from "./layout";

export interface DevisRequest {
  services: string[];
  name: string;
  email: string | null;
  phone: string | null;
  commune: string;
  date: string | null;
  message: string | null;
  photos: number;
}

const f = (text: string) => frenchSpacing(text, "fr");

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("fr-BE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function rows(r: DevisRequest): [string, string][] {
  return [
    ["Services", r.services.join(", ")],
    ["Commune", r.commune],
    ["Date", r.date ? longDate(r.date) : "Pas de date"],
  ];
}

export function businessDevisEmail(r: DevisRequest) {
  const services = r.services.join(" + ");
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
        details([...contact, ...rows(r).map(([l, v]): [string, string] => [l, esc(v)])]),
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
      ...rows(r).map(([l, v]) => `${l} : ${v}`),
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

export function customerDevisEmail(r: DevisRequest) {
  const first = r.name.split(/\s+/)[0];
  const intro = `Merci pour votre demande. Nous étudions ce qu'il y a à faire et vous envoyons un devis écrit sous 24 h. S'il nous manque une information, nous vous appelons ou vous écrivons d'abord.`;
  return {
    subject: f("Nous avons bien reçu votre demande de devis"),
    html: layout({
      locale: "fr",
      preheader: esc(f(`Merci ${first}, votre devis arrive sous 24 h.`)),
      title: f("Nous avons bien reçu votre demande"),
      body: [
        paragraph(esc(f(`Bonjour ${first},`))),
        paragraph(esc(f(intro))),
        paragraph(`<strong>${esc(f("Votre demande :"))}</strong>`),
        details(rows(r).map(([l, v]): [string, string] => [l, esc(f(v))])),
        r.message ? quote(multiline(r.message)) : "",
        `<div style="margin-top:24px">${button(esc(`Appeler le ${site.phone.display}`), contactLinks.phone)}</div>`,
        paragraph(esc(f("Pour ajouter une photo ou une précision, répondez simplement à cet e-mail."))),
      ].join(""),
      note: esc(f("Vous recevez cet e-mail car vous avez demandé un devis sur trousso.be.")),
    }),
    text: [
      f(`Bonjour ${first},`),
      "",
      f(intro),
      "",
      f("Votre demande :"),
      ...rows(r).map(([l, v]) => f(`${l} : ${v}`)),
      r.message ? `\n${r.message}` : "",
      "",
      f("Pour ajouter une photo ou une précision, répondez simplement à cet e-mail."),
      site.phone.display,
      "",
      site.name,
    ].join("\n"),
  };
}
