import fauteuil from "../../assets/images/fauteuil-sorti.jpg";
import travaux from "../../assets/images/petits-travaux.jpg";
import sejour from "../../assets/images/sejour-vide.jpg";
import haie from "../../assets/images/taille-haie.jpg";
import joints from "../../assets/images/joints-silicone-baignoire.jpg";
import { photosServices } from "../accueil/images";
import type { ServiceId } from "../accueil/services";

export const couleur = { vidage: "orange", travaux: "bleu", nettoyage: "violet", jardin: "vert" } as const;

// The large photo of each trade (hero tags on /services, top of a service page).
export const vues: Record<ServiceId, { photo: ImageMetadata; alt: string; x: string }> = {
  vidage: { photo: fauteuil, alt: "Deux personnes sortent un fauteuil d'une maison", x: "42%" },
  travaux: { photo: travaux, alt: "Une personne rebouche des trous dans un mur", x: "30%" },
  nettoyage: { photo: sejour, alt: "Séjour vide et propre, fenêtre ouverte", x: "32%" },
  jardin: { photo: haie, alt: "Une personne taille une haie", x: "48%" },
};

// The second photo, on the tag of a card: never the same as the large one.
export const etiquettes = {
  ...photosServices,
  travaux: { src: joints, alt: "Une personne refait le joint en silicone d'une baignoire", x: "44%" },
};
