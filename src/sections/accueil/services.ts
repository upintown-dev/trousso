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

export const tailles = [
  { id: "studio", nom: "Studio", pour: "un studio" },
  { id: "deux", nom: "2 chambres", pour: "un deux-chambres" },
  { id: "maison", nom: "Maison", pour: "une maison trois chambres" },
] as const;

export type Taille = (typeof tailles)[number]["id"];

// Starting prices of the mockup.
export const prix: Record<ServiceId, Record<Taille, number>> = {
  vidage: { studio: 450, deux: 850, maison: 1600 },
  travaux: { studio: 390, deux: 590, maison: 890 },
  nettoyage: { studio: 290, deux: 420, maison: 650 },
  jardin: { studio: 320, deux: 320, maison: 480 },
};

// Working days on site.
export const jours: Record<ServiceId, Record<Taille, number>> = {
  vidage: { studio: 1, deux: 1, maison: 2 },
  travaux: { studio: 1, deux: 2, maison: 3 },
  nettoyage: { studio: 1, deux: 1, maison: 2 },
  jardin: { studio: 1, deux: 1, maison: 1 },
};
