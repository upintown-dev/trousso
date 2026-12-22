import type { ServiceId } from "../accueil/services";

// The services page orients: one line per trade, then the situations a visitor recognises.
// The detail of each trade (included, excluded, what moves the price) lives in contenu.ts for the service pages.

export const metiers: { id: ServiceId; nom: string; regle: string; page: string }[] = [
  {
    id: "vidage",
    nom: "Vidage et débarras",
    regle: "Le logement est vidé, de la cave au grenier. Ce qui compte vous est remis.",
    page: "/services/vidage",
  },
  {
    id: "travaux",
    nom: "Petites réparations et peinture",
    regle: "Trous, joints, poignées, murs : les traces d'usage disparaissent.",
    page: "/services/petits-travaux",
  },
  {
    id: "nettoyage",
    nom: "Nettoyage complet",
    regle: "Prêt à être visité, jusque dans les placards.",
    page: "/services/nettoyage-complet",
  },
  {
    id: "jardin",
    nom: "Extérieurs",
    regle: "Pelouse, haies et terrasse nettes pour la première visite.",
    page: "/services/jardin",
  },
];

export const situations: {
  id: string;
  titre: string;
  contexte: string;
  faits: string[];
  metiers: ServiceId[];
  note: string;
}[] = [
  {
    id: "fin-de-bail",
    titre: "Votre locataire s'en va",
    contexte: "Entre l'état des lieux de sortie et le prochain locataire.",
    faits: [
      "Nous sortons ce qu'il a laissé.",
      "Nous rebouchons, refaisons les joints et repeignons ce qui doit l'être.",
      "Nous nettoyons tout, cuisine et salle de bain comprises.",
    ],
    metiers: ["vidage", "travaux", "nettoyage"],
    note: "Nous commençons après l'état des lieux de sortie, pour que les dégâts restent constatables.",
  },
  {
    id: "succession",
    titre: "Vous héritez d'un logement",
    contexte: "Une maison ou un appartement à vider avant de le vendre.",
    faits: [
      "Papiers, photos et bijoux sont mis de côté et vous sont remis contre reçu.",
      "Ce qui peut servir part au réemploi, le reste est évacué.",
      "Le logement est nettoyé, et le jardin remis en ordre s'il y en a un.",
    ],
    metiers: ["vidage", "nettoyage", "jardin"],
    note: "Nous demandons l'accord écrit de tous les héritiers avant de commencer.",
  },
  {
    id: "vente",
    titre: "Vous vendez ou vous relouez",
    contexte: "Le logement doit plaire dès les photos et la première visite.",
    faits: [
      "Les pièces sont dégagées et les petits défauts réparés.",
      "Tout est nettoyé, vitres comprises.",
      "Le jardin et la terrasse sont présentables.",
    ],
    metiers: ["vidage", "travaux", "nettoyage", "jardin"],
    note: "Les quatre ensemble, dans le bon ordre : c'est la formule Logement prêt.",
  },
];

export const mentionPrix = "Prix de départ selon la taille du logement, devis gratuit écrit sous 48 h.";

export const devisPour = (ids: ServiceId[]) => `/?metiers=${ids.join(",")}#contact`;
