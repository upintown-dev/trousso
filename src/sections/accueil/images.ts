import vidage from "../../assets/images/grenier-vide.jpg";
import travaux from "../../assets/images/petits-travaux.jpg";
import nettoyage from "../../assets/images/nettoyage-four.jpg";
import jardin from "../../assets/images/dechets-verts.jpg";
import type { ServiceId } from "./services";

// One photo per service, with the horizontal point that keeps the person in a narrow crop.
export const photosServices: Record<ServiceId, { src: ImageMetadata; alt: string; x: string }> = {
  vidage: { src: vidage, alt: "Une personne gantée soulève des cartons dans un grenier à moitié vidé", x: "72%" },
  travaux: { src: travaux, alt: "Une personne rebouche des trous dans un mur avant de le repeindre", x: "28%" },
  nettoyage: { src: nettoyage, alt: "Une personne nettoie l'intérieur d'un four dans une cuisine vide", x: "62%" },
  jardin: { src: jardin, alt: "Une personne ratisse des déchets verts dans un jardin de ville", x: "40%" },
};
