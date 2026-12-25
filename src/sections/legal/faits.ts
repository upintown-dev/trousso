import { facts } from "../../data/facts";
import { site, t, type Locale } from "../../data/site";
import { textes } from "../../i18n/textes";

const pays = textes({ fr: "Belgique", nl: "België", en: "Belgium" });
// A Belgian address writes its letterbox "boîte" in French, "bus" in Dutch and "box" in English.
const boite = textes({ fr: " boîte ", nl: " bus ", en: " box " });

// A value still invented in site.json shows as its bracketed placeholder; the real value replaces it once confirmed.
const ou = (chemin: string, valeur: string, crochets: string) =>
  facts.fake.includes(chemin) ? `[${crochets}]` : valeur;

export const faitsDe = (l: Locale) => ({
  responsable: ou("legal.owner", site.legal.owner, "responsable"),
  forme: ou("legal.form", t(site.legal.form, l), "forme juridique"),
  siege: ou(
    "address.street",
    `${site.address.street.replace(" boîte ", boite[l])}, ${site.address.postalCode} ${t(site.address.city, l)}, ${pays[l]}`,
    "adresse",
  ),
  bce: ou("legal.companyNumber", site.legal.companyNumber, "BCE"),
  tva: ou("legal.vatNumber", site.legal.vatNumber, "numéro"),
  email: ou("email", site.email, "e-mail"),
  telephone: ou("phone", site.phone.display, "téléphone"),
});

export const faits = faitsDe("fr");

// The lawyer's text names these values in brackets, in every language (the brackets keep their French names):
// they come from site.json, like everywhere else on the site.
export const remplir = (texte: string, l: Locale = "fr") => {
  const v = faitsDe(l);
  return texte
    .replaceAll("TVA [numéro]", `TVA ${v.tva}`)
    .replaceAll("[responsable]", v.responsable)
    .replaceAll("[forme juridique]", v.forme)
    .replaceAll("[adresse]", v.siege)
    .replaceAll("[BCE]", v.bce)
    .replaceAll("[e-mail]", v.email)
    .replaceAll("[téléphone]", v.telephone);
};
