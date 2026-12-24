import { facts } from "../../data/facts";
import { site, t } from "../../data/site";

// A value still invented in site.json shows as its bracketed placeholder; the real value replaces it once confirmed.
const ou = (chemin: string, valeur: string, crochets: string) =>
  facts.fake.includes(chemin) ? `[${crochets}]` : valeur;

export const faits = {
  responsable: ou("legal.owner", site.legal.owner, "responsable"),
  forme: ou("legal.form", t(site.legal.form, "fr"), "forme juridique"),
  siege: ou(
    "address.street",
    `${site.address.street}, ${site.address.postalCode} ${t(site.address.city, "fr")}, Belgique`,
    "adresse",
  ),
  bce: ou("legal.companyNumber", site.legal.companyNumber, "BCE"),
  tva: ou("legal.vatNumber", site.legal.vatNumber, "numéro"),
  email: ou("email", site.email, "e-mail"),
  telephone: ou("phone", site.phone.display, "téléphone"),
};

// The lawyer's text names these values in brackets: they come from site.json, like everywhere else on the site.
export const remplir = (texte: string) =>
  texte
    .replaceAll("TVA [numéro]", `TVA ${faits.tva}`)
    .replaceAll("[responsable]", faits.responsable)
    .replaceAll("[forme juridique]", faits.forme)
    .replaceAll("[adresse]", faits.siege)
    .replaceAll("[BCE]", faits.bce)
    .replaceAll("[e-mail]", faits.email)
    .replaceAll("[téléphone]", faits.telephone);
