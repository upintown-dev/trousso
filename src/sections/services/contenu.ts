import type { ServiceId } from "../accueil/services";

// What each service includes, from the terms (articles 1.2, 1.4, 4.1, 12) and CONTENU.md. For the service pages.
export const details: Record<
  ServiceId,
  { promesse: string; photo: string; compris: string[]; horsCadre?: string; prixDepend: string }
> = {
  vidage: {
    promesse: "La place est libre, de la cave au grenier.",
    photo: "une personne porte un fauteuil vers la porte d'un appartement vide",
    compris: [
      "Meubles, électroménager et encombrants sortis, cave et grenier compris",
      "Papiers, photos, bijoux et clés mis de côté et remis contre reçu",
      "Ce qui peut servir part au réemploi, le reste vers une installation autorisée",
      "Évacuation et traitement des déchets compris dans le prix",
    ],
    horsCadre: "Amiante, produits chimiques et bouteilles de gaz",
    prixDepend: "Le volume, l'étage, l'ascenseur et la place pour se garer.",
  },
  travaux: {
    promesse: "Les traces de la vie d'avant disparaissent.",
    photo: "main qui rebouche un trou dans un mur blanc, rouleau posé au sol",
    compris: [
      "Trous rebouchés, murs et plafonds repeints",
      "Joints silicone refaits dans la cuisine et la salle de bain",
      "Poignées, ampoules et petits éléments remplacés à l'identique",
      "Fournitures courantes comprises",
    ],
    horsCadre: "Rénovation, gaz, chauffage, électricité ou plomberie au-delà d'un remplacement",
    prixDepend: "Le nombre de pièces à repeindre et l'état des murs.",
  },
  nettoyage: {
    promesse: "Prêt pour les visites, jusque dans les placards.",
    photo: "personne accroupie qui nettoie l'intérieur d'un four ouvert",
    compris: [
      "Cuisine : four, hotte, frigo et placards, dedans et dehors",
      "Salle de bain et WC détartrés",
      "Vitres et châssis, plinthes, dessus de portes",
      "Sols lavés, pièce par pièce",
    ],
    prixDepend: "La surface et l'état : après des travaux, il y a plus de poussière.",
  },
  jardin: {
    promesse: "Un jardin présentable dès la première visite.",
    photo: "personne qui ratisse des feuilles devant une haie taillée",
    compris: [
      "Pelouse tondue et bordures nettes",
      "Haies taillées",
      "Terrasse et allée nettoyées",
      "Déchets verts évacués",
    ],
    horsCadre: "Abattage et élagage d'arbres, qui demandent un permis à Bruxelles",
    prixDepend: "La surface du jardin et la hauteur des haies.",
  },
};

export const questions = [
  {
    q: "Je peux ne prendre qu'un service ?",
    r: "Oui, chaque service se commande seul. Si vous en prenez plusieurs, nous fixons l'ordre et le calendrier pour vous.",
  },
  {
    q: "Le prix peut-il changer en cours de route ?",
    r: "Le prix du devis est ferme. Si le logement est très différent des photos, nous vous le montrons et proposons un complément : rien n'est facturé sans votre accord écrit.",
  },
  {
    q: "Qui vient dans le logement ?",
    r: "Des entreprises partenaires que nous choisissons. Vous recevez leur nom et la date de passage avant l'intervention, et nous restons votre seul contact.",
  },
  {
    q: "Vous travaillez pour les agences et les syndics ?",
    r: "Oui. Un devis par bien, et le rapport photo à transmettre au propriétaire.",
  },
];
