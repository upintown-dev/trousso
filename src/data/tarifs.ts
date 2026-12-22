import type { ServiceId } from "../sections/accueil/services";

// Provisional entry prices, to be reviewed with the partners' rates. Trousso does not charge VAT: these are final
// prices, the same for private and professional clients.
export const tarifs: Record<ServiceId, { des: number; unite: string; suite?: string }> = {
  vidage: {
    des: 190,
    unite: "jusqu'à 3 m³",
    suite: "Puis 45 € par m³. Une pièce meublée fait environ 4 à 5 m³.",
  },
  travaux: {
    des: 130,
    unite: "pour 2 heures",
    suite: "65 € de l'heure, 2 heures minimum, petit matériel compris.",
  },
  nettoyage: {
    des: 190,
    unite: "minimum",
    suite: "Environ 7 € par m².",
  },
  jardin: {
    des: 150,
    unite: "jusqu'à 50 m²",
    suite:
      "Petit jardin de ville ou cour. De 50 à 200 m², à partir de 320 €. Au-delà, sur devis. Déchets verts évacués compris.",
  },
};

export const mentionTarifs = "Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos.";
