import { services, type ServiceId } from "../accueil/services";

// The services page orients: one line per trade, then the situations a visitor recognises.
// The detail of each trade (included, excluded, what moves the price) lives in contenu.ts for the service pages.

const regles: { id: ServiceId; nom: string; regle: string }[] = [
  // First and open on arrival: the case the business wants most.
  {
    id: "vidage",
    nom: "Vidage et débarras",
    regle: "Le logement est vidé, de la cave au grenier. Ce qui compte vous est remis.",
  },
  {
    id: "travaux",
    nom: "Petits travaux",
    regle: "Trous, joints, clenches, retouches : les traces d'usage disparaissent.",
  },
  {
    id: "nettoyage",
    nom: "Nettoyage complet",
    regle: "Prêt à être visité, jusque dans les placards.",
  },
  {
    id: "jardin",
    nom: "Extérieurs",
    regle: "Pelouse, haies et terrasse nettes pour la première visite.",
  },
];

export const metiers = regles.map((m) => ({ ...m, page: services.find((s) => s.id === m.id)!.page }));

export const situations: {
  id: string;
  court: string;
  titre: string;
  contexte: string;
  etapes: { id: ServiceId; fait: string }[];
  note?: string;
}[] = [
  {
    id: "vente",
    court: "Une vente ou une location",
    titre: "Vous vendez ou vous relouez",
    contexte: "Le logement doit plaire dès les photos et la première visite.",
    etapes: [
      { id: "vidage", fait: "Les pièces sont dégagées." },
      { id: "travaux", fait: "Les petits défauts sont réparés." },
      { id: "nettoyage", fait: "Tout brille, vitres comprises." },
      { id: "jardin", fait: "Jardin et terrasse sont présentables." },
    ],
    note: "Les quatre ensemble : la formule Logement prêt.",
  },
  {
    id: "fin-de-bail",
    court: "Une fin de bail",
    titre: "Votre locataire s'en va",
    contexte: "Entre l'état des lieux de sortie et le prochain locataire.",
    etapes: [
      { id: "vidage", fait: "Tout ce que le locataire a laissé est évacué." },
      { id: "travaux", fait: "Trous rebouchés, joints refaits, retouches de peinture où il faut." },
      { id: "nettoyage", fait: "Tout est nettoyé, cuisine et salle de bain comprises." },
    ],
    note: "Nous commençons après l'état des lieux de sortie.",
  },
  {
    id: "succession",
    court: "Une succession",
    titre: "Vous héritez d'un logement",
    contexte: "Une maison ou un appartement à vider avant de le vendre.",
    etapes: [
      {
        id: "vidage",
        fait: "Papiers, photos et bijoux vous sont remis contre reçu, le reste part au réemploi ou est évacué.",
      },
      { id: "nettoyage", fait: "Le logement est nettoyé de fond en comble." },
      { id: "jardin", fait: "Le jardin est remis en ordre, s'il y en a un." },
    ],
    note: "Avec l'accord écrit de tous les héritiers.",
  },
];

export const devisPour = (ids: ServiceId[]) => `/?metiers=${ids.join(",")}#contact`;
