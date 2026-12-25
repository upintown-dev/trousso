import cuisineAvant from "../../assets/images/cuisine-avant.jpg";
import cuisineApres from "../../assets/images/cuisine-apres.jpg";
import sejourAvant from "../../assets/images/sejour-avant.jpg";
import sejourApres from "../../assets/images/sejour-apres.jpg";
import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";

const noms = textes({
  fr: { cuisine: "Cuisine", sejour: "Séjour" },
  nl: { cuisine: "Keuken", sejour: "Woonkamer" },
  en: { cuisine: "Kitchen", sejour: "Living room" },
});

export const pieces = (l: Locale) => [
  { id: "cuisine", nom: noms[l].cuisine, avant: cuisineAvant, apres: cuisineApres, x: 58 },
  { id: "sejour", nom: noms[l].sejour, avant: sejourAvant, apres: sejourApres, x: 50 },
];

/** The words around the before/after viewer. */
export const motsRapport = textes({
  fr: {
    exemple: "Exemple de rapport",
    piece: "Pièce",
    avant: "Avant",
    apres: "Après",
    altApres: (p: string) => `${p} après : pièce vide et propre`,
    altAvant: (p: string) => `${p} avant : meubles, cartons et sacs`,
    glisser: (p: string) => `${p} : glisser entre avant et après`,
  },
  nl: {
    exemple: "Voorbeeld van een verslag",
    piece: "Ruimte",
    avant: "Voor",
    apres: "Na",
    altApres: (p: string) => `${p} na: lege, schone ruimte`,
    altAvant: (p: string) => `${p} voor: meubels, dozen en zakken`,
    glisser: (p: string) => `${p}: schuif tussen voor en na`,
  },
  en: {
    exemple: "Sample report",
    piece: "Room",
    avant: "Before",
    apres: "After",
    altApres: (p: string) => `${p} after: empty and clean`,
    altAvant: (p: string) => `${p} before: furniture, boxes and bags`,
    glisser: (p: string) => `${p}: slide between before and after`,
  },
});
