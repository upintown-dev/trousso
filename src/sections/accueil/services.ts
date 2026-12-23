// Mockup offer, prices and durations: to confirm with Trousso.
export const services = [
  {
    id: "vidage",
    nom: "Vidage et débarras",
    court: "Vidage",
    page: "/services/vidage",
    texte: "Maison, appartement, cave, grenier, encombrants. Tout est sorti, trié et évacué.",
    etape: "La place est libre.",
  },
  {
    id: "travaux",
    nom: "Petits travaux",
    court: "Petits travaux",
    page: "/services/petits-travaux",
    texte: "Trous rebouchés, retouches de peinture, joints refaits, petits remplacements. Pas de rénovation.",
    etape: "Sur des murs dégagés.",
  },
  {
    id: "nettoyage",
    nom: "Nettoyage complet",
    court: "Nettoyage",
    page: "/services/nettoyage-complet",
    texte: "Après un déménagement, une fin de bail ou des travaux. Cuisine, sanitaires, vitres, sols.",
    etape: "Après les petits travaux, la poussière part avec.",
  },
  {
    id: "jardin",
    nom: "Extérieurs",
    court: "Extérieurs",
    page: "/services/jardin",
    texte: "Pelouse tondue, haies taillées, déchets verts évacués.",
    etape: "En dernier, pour ne rien ramener à l'intérieur.",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
export const ordre = services.map((s) => s.id) as ServiceId[];

export const formule = { nom: "Logement prêt", page: "/services" };

// Working days on site for a two-bedroom flat, the example the home page uses.
export const jours: Record<ServiceId, number> = {
  vidage: 1,
  travaux: 2,
  nettoyage: 1,
  jardin: 1,
};
