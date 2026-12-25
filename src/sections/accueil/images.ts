import vidage from "../../assets/images/grenier-vide.jpg";
import travaux from "../../assets/images/petits-travaux.jpg";
import nettoyage from "../../assets/images/nettoyage-four.jpg";
import jardin from "../../assets/images/dechets-verts.jpg";
import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";
import type { ServiceId } from "./services";

const alts = textes<Record<ServiceId, string>>({
  fr: {
    vidage: "Une personne gantée soulève des cartons dans un grenier à moitié vidé",
    travaux: "Une personne rebouche des trous dans un mur",
    nettoyage: "Une personne nettoie l'intérieur d'un four dans une cuisine vide",
    jardin: "Une personne ratisse des déchets verts dans un jardin de ville",
  },
  nl: {
    vidage: "Iemand met werkhandschoenen tilt dozen op een half leeggemaakte zolder",
    travaux: "Iemand dicht gaten in een muur",
    nettoyage: "Iemand maakt de binnenkant van een oven schoon in een lege keuken",
    jardin: "Iemand harkt groenafval bijeen in een stadstuin",
  },
  en: {
    vidage: "A person in work gloves lifts boxes in a half-cleared attic",
    travaux: "A person fills holes in a wall",
    nettoyage: "A person cleans the inside of an oven in an empty kitchen",
    jardin: "A person rakes green waste in a town garden",
  },
});

// One photo per service, with the horizontal point that keeps the person in a narrow crop.
export const photosServices = (l: Locale): Record<ServiceId, { src: ImageMetadata; alt: string; x: string }> => ({
  vidage: { src: vidage, alt: alts[l].vidage, x: "72%" },
  travaux: { src: travaux, alt: alts[l].travaux, x: "28%" },
  nettoyage: { src: nettoyage, alt: alts[l].nettoyage, x: "62%" },
  jardin: { src: jardin, alt: alts[l].jardin, x: "40%" },
});
