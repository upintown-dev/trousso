import fauteuil from "../../assets/images/fauteuil-sorti.jpg";
import travaux from "../../assets/images/petits-travaux.jpg";
import sejour from "../../assets/images/sejour-vide.jpg";
import haie from "../../assets/images/taille-haie.jpg";
import joints from "../../assets/images/joints-silicone-baignoire.jpg";
import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";
import { photosServices } from "../accueil/images";
import type { ServiceId } from "../accueil/services";

export const couleur = { vidage: "orange", travaux: "bleu", nettoyage: "violet", jardin: "vert" } as const;

const alts = textes({
  fr: {
    vidage: "Deux personnes sortent un fauteuil d'une maison",
    travaux: "Une personne rebouche des trous dans un mur",
    nettoyage: "Séjour vide et propre, fenêtre ouverte",
    jardin: "Une personne taille une haie",
    joints: "Une personne refait le joint en silicone d'une baignoire",
  },
  nl: {
    vidage: "Twee mensen dragen een zetel een huis uit",
    travaux: "Iemand dicht gaten in een muur",
    nettoyage: "Lege, schone woonkamer met open raam",
    jardin: "Iemand snoeit een haag",
    joints: "Iemand vernieuwt de siliconevoeg van een bad",
  },
  en: {
    vidage: "Two people carry an armchair out of a house",
    travaux: "A person fills holes in a wall",
    nettoyage: "Empty, clean living room with the window open",
    jardin: "A person trims a hedge",
    joints: "A person redoes the silicone seal around a bath",
  },
});

// The large photo of each trade (hero tags on /services, top of a service page).
export const vues = (l: Locale): Record<ServiceId, { photo: ImageMetadata; alt: string; x: string }> => ({
  vidage: { photo: fauteuil, alt: alts[l].vidage, x: "42%" },
  travaux: { photo: travaux, alt: alts[l].travaux, x: "30%" },
  nettoyage: { photo: sejour, alt: alts[l].nettoyage, x: "32%" },
  jardin: { photo: haie, alt: alts[l].jardin, x: "48%" },
});

// The second photo, on the tag of a card: never the same as the large one.
export const etiquettes = (l: Locale) => ({
  ...photosServices(l),
  travaux: { src: joints, alt: alts[l].joints, x: "44%" },
});
