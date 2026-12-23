import type { ServiceId } from "../sections/accueil/services";

// Provisional prices, to be reviewed with the partners' rates. Trousso does not charge VAT: these are final
// prices, the same for private and professional clients.
const vidage = { des: 190, jusqua: 3, parM3: 45 };
const travaux = { heure: 65, minimum: 2 };
const nettoyage = { parM2: 7, minimum: 190 };
const jardin = { petit: { des: 150, jusqua: 50 }, moyen: { des: 320, jusqua: 200 } };

export const remise = { taux: 0.05, desServices: 3 };

export const euros = (n: number) => `${n.toLocaleString("fr-BE").replace(/\s/g, "\u00a0")}\u00a0€`;

export const tarifs: Record<ServiceId, { des: number; unite: string; suite?: string }> = {
  vidage: {
    des: vidage.des,
    unite: `jusqu'à ${vidage.jusqua} m³`,
    suite: `Puis ${vidage.parM3} € par m³.`,
  },
  travaux: {
    des: travaux.heure * travaux.minimum,
    unite: `pour ${travaux.minimum} heures`,
    suite: `${travaux.heure} € de l'heure, ${travaux.minimum} heures minimum, petit matériel compris.`,
  },
  nettoyage: {
    des: nettoyage.minimum,
    unite: "minimum",
    suite: `Environ ${nettoyage.parM2} € par m².`,
  },
  jardin: {
    des: jardin.petit.des,
    unite: `jusqu'à ${jardin.petit.jusqua} m²`,
    suite: `Petit jardin de ville ou cour. De ${jardin.petit.jusqua} à ${jardin.moyen.jusqua} m², à partir de ${jardin.moyen.des} €. Au-delà, sur devis.`,
  },
};

// Entry price and unit, as the home cards show them: small words around one large amount.
export const entrees: Record<ServiceId, { avant?: string; montant: number; apres?: string; detail: string }> = {
  vidage: { avant: "dès", montant: vidage.des, detail: `jusqu'à ${vidage.jusqua} m³, puis ${vidage.parM3} € par m³` },
  travaux: {
    montant: travaux.heure,
    apres: "de l'heure",
    detail: `${travaux.minimum} heures minimum (dès ${euros(travaux.heure * travaux.minimum)})`,
  },
  nettoyage: { avant: "environ", montant: nettoyage.parM2, apres: "par m²", detail: `dès ${euros(nettoyage.minimum)}` },
  jardin: {
    avant: "dès",
    montant: jardin.petit.des,
    detail: `jusqu'à ${jardin.petit.jusqua} m², dès ${euros(jardin.moyen.des)} de ${jardin.petit.jusqua} à ${jardin.moyen.jusqua} m², au-delà sur devis`,
  },
};

export const prixVidage = (m3: number) => vidage.des + Math.max(0, m3 - vidage.jusqua) * vidage.parM3;
export const prixTravaux = (heures: number) => Math.max(heures, travaux.minimum) * travaux.heure;
export const prixNettoyage = (m2: number) => Math.max(m2 * nettoyage.parM2, nettoyage.minimum);

const exempleLignes: { id: ServiceId; quoi: string; montant: number }[] = [
  { id: "vidage", quoi: "12 m³", montant: prixVidage(12) },
  { id: "travaux", quoi: "3 heures", montant: prixTravaux(3) },
  { id: "nettoyage", quoi: "70 m²", montant: prixNettoyage(70) },
];
const exempleTotal = exempleLignes.reduce((t, l) => t + l.montant, 0);

export const exemple = {
  logement: "Appartement 2 chambres à Ixelles",
  lignes: exempleLignes,
  total: exempleTotal,
  avecRemise: Math.round(exempleTotal * (1 - remise.taux)),
};

export const mentionTarifs = "Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos.";
