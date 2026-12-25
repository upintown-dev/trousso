import type { Locale } from "./site";
import type { ServiceId } from "../sections/accueil/services";
import { euros, textes } from "../i18n/textes";

export { euros };

// Provisional prices, to be reviewed with the partners' rates. Trousso does not charge VAT: these are final
// prices, the same for private and professional clients.
const vidage = { des: 190, jusqua: 3, parM3: 45 };
const travaux = { heure: 65, minimum: 2 };
const nettoyage = { parM2: 7, minimum: 190 };
const jardin = { petit: { des: 150, jusqua: 50 }, moyen: { des: 320, jusqua: 200 } };

export const remise = { taux: 0.05, desServices: 3 };

type Tarif = { des: number; unite: string; repere?: string };

// One format everywhere: the entry price ("dès"), the line under it, and for the clearance a sense of what a m³ is.
export const tarifs = (l: Locale): Record<ServiceId, Tarif> => {
  const e = (n: number) => euros(n, l);
  return textes<Record<ServiceId, Tarif>>({
    fr: {
      vidage: {
        des: vidage.des,
        unite: `Jusqu'à ${vidage.jusqua} m³, puis ${e(vidage.parM3)} par m³.`,
        repere: `${vidage.jusqua} m³, c'est à peu près un canapé, un lit double et une dizaine de cartons.`,
      },
      travaux: {
        des: travaux.heure * travaux.minimum,
        unite: `${e(travaux.heure)} de l'heure, ${travaux.minimum} heures minimum, petit matériel compris.`,
      },
      nettoyage: { des: nettoyage.minimum, unite: `Environ ${e(nettoyage.parM2)} par m².` },
      jardin: {
        des: jardin.petit.des,
        unite: `Jardin jusqu'à ${jardin.petit.jusqua} m². De ${jardin.petit.jusqua} à ${jardin.moyen.jusqua} m² : dès ${e(jardin.moyen.des)}. Plus grand : sur devis.`,
      },
    },
    nl: {
      vidage: {
        des: vidage.des,
        unite: `Tot ${vidage.jusqua} m³, daarna ${e(vidage.parM3)} per m³.`,
        repere: `${vidage.jusqua} m³ is ongeveer een zetel, een tweepersoonsbed en een tiental dozen.`,
      },
      travaux: {
        des: travaux.heure * travaux.minimum,
        unite: `${e(travaux.heure)} per uur, minimaal ${travaux.minimum} uur, klein materiaal inbegrepen.`,
      },
      nettoyage: { des: nettoyage.minimum, unite: `Ongeveer ${e(nettoyage.parM2)} per m².` },
      jardin: {
        des: jardin.petit.des,
        unite: `Tuin tot ${jardin.petit.jusqua} m². Van ${jardin.petit.jusqua} tot ${jardin.moyen.jusqua} m²: vanaf ${e(jardin.moyen.des)}. Groter: op offerte.`,
      },
    },
    en: {
      vidage: {
        des: vidage.des,
        unite: `Up to ${vidage.jusqua} m³, then ${e(vidage.parM3)} per m³.`,
        repere: `${vidage.jusqua} m³ is roughly a sofa, a double bed and ten or so boxes.`,
      },
      travaux: {
        des: travaux.heure * travaux.minimum,
        unite: `${e(travaux.heure)} an hour, ${travaux.minimum} hours minimum, small materials included.`,
      },
      nettoyage: { des: nettoyage.minimum, unite: `About ${e(nettoyage.parM2)} per m².` },
      jardin: {
        des: jardin.petit.des,
        unite: `Gardens up to ${jardin.petit.jusqua} m². From ${jardin.petit.jusqua} to ${jardin.moyen.jusqua} m²: from ${e(jardin.moyen.des)}. Larger: on quote.`,
      },
    },
  })[l];
};

export const prixVidage = (m3: number) => vidage.des + Math.max(0, m3 - vidage.jusqua) * vidage.parM3;
export const prixTravaux = (heures: number) => Math.max(heures, travaux.minimum) * travaux.heure;
export const prixNettoyage = (m2: number) => Math.max(m2 * nettoyage.parM2, nettoyage.minimum);

const quantites = textes({
  fr: { vidage: "12 m³", travaux: "3 heures", nettoyage: "70 m²", logement: "Appartement 2 chambres à Ixelles" },
  nl: { vidage: "12 m³", travaux: "3 uur", nettoyage: "70 m²", logement: "Appartement met 2 slaapkamers in Elsene" },
  en: { vidage: "12 m³", travaux: "3 hours", nettoyage: "70 m²", logement: "Two-bedroom flat in Ixelles" },
});

const lignes: { id: ServiceId; montant: number }[] = [
  { id: "vidage", montant: prixVidage(12) },
  { id: "travaux", montant: prixTravaux(3) },
  { id: "nettoyage", montant: prixNettoyage(70) },
];
const total = lignes.reduce((t, l) => t + l.montant, 0);

export const exemple = (l: Locale) => ({
  logement: quantites[l].logement,
  lignes: lignes.map((x) => ({ ...x, quoi: quantites[l][x.id as "vidage" | "travaux" | "nettoyage"] })),
  total,
  avecRemise: Math.round(total * (1 - remise.taux)),
});

export const mentionTarifs = (l: Locale) =>
  textes({
    fr: "Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos.",
    nl: "Eindprijzen, btw niet van toepassing. De exacte prijs staat in de offerte, op basis van foto's.",
    en: "Final prices, VAT not applicable. The exact price is set in the quote, based on photos.",
  })[l];
