// Mockup offer, prices and durations: to confirm with Trousso.
export const services = [
  {
    id: "vidage",
    nom: "Vidage et débarras",
    court: "Vidage",
    page: "/vidage-debarras",
    texte: "Maison, appartement, cave, grenier, encombrants. Tout est sorti, trié et évacué.",
    etape: "La place est libre.",
  },
  {
    id: "travaux",
    nom: "Petites réparations et peinture",
    court: "Réparations",
    page: "/petits-travaux",
    texte: "Trous rebouchés, murs repeints, joints refaits, petits remplacements. Pas de rénovation.",
    etape: "Sur des murs dégagés.",
  },
  {
    id: "nettoyage",
    nom: "Nettoyage complet",
    court: "Nettoyage",
    page: "/nettoyage",
    texte: "Après un déménagement, une fin de bail ou des travaux. Cuisine, sanitaires, vitres, sols.",
    etape: "Après la peinture, la poussière des travaux part avec.",
  },
  {
    id: "jardin",
    nom: "Extérieurs",
    court: "Extérieurs",
    page: "/jardin",
    texte: "Pelouse tondue, haies taillées, déchets verts évacués.",
    etape: "En dernier, pour ne rien ramener à l'intérieur.",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
export const ordre = services.map((s) => s.id) as ServiceId[];

export const formule = { nom: "Logement prêt", page: "/debarras-et-nettoyage" };

export const options = [
  { id: "peb", nom: "Certificat PEB et contrôle électrique" },
  { id: "serrure", nom: "Changement de serrure ou de cylindre" },
] as const;

// FAKE: Trousso's numbers, to replace.
export const telephone = "0400 00 00 00";
export const whatsapp = "0400 00 00 00";

export const zone =
  "Les 19 communes de Bruxelles et les communes voisines, comme Zaventem, Dilbeek, Kraainem ou Rhode-Saint-Genèse.";

export const communes = [
  "Anderlecht",
  "Auderghem",
  "Berchem-Sainte-Agathe",
  "Bruxelles-Ville",
  "Etterbeek",
  "Evere",
  "Forest",
  "Ganshoren",
  "Ixelles",
  "Jette",
  "Koekelberg",
  "Molenbeek-Saint-Jean",
  "Saint-Gilles",
  "Saint-Josse-ten-Noode",
  "Schaerbeek",
  "Uccle",
  "Watermael-Boitsfort",
  "Woluwe-Saint-Lambert",
  "Woluwe-Saint-Pierre",
];
export const voisines = "Et les communes voisines, comme Zaventem, Dilbeek, Kraainem ou Rhode-Saint-Genèse.";

export const tailles = [
  { id: "studio", nom: "Studio", pour: "un studio" },
  { id: "deux", nom: "2 chambres", pour: "un deux chambres" },
  { id: "maison", nom: "Maison", pour: "une maison trois chambres" },
] as const;

type Taille = (typeof tailles)[number]["id"];

// Prices with VAT, for a private customer.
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

export const horsTva = (n: number) => Math.round(n / 1.21 / 5) * 5;
