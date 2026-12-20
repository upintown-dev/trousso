export const services = [
  {
    id: "vidage",
    nom: "Vidage",
    texte: "Meubles, électroménager, cave et grenier. Tout est sorti, trié et évacué.",
    prix: 450,
    pour: "pour un studio",
    photo: "Photo : une cave encombrée, un fauteuil sorti par deux personnes",
  },
  {
    id: "nettoyage",
    nom: "Nettoyage complet",
    texte: "Cuisine dégraissée, sanitaires détartrés, vitres, sols, intérieur des armoires.",
    prix: 290,
    pour: "pour un studio",
    photo: "Photo : une main gantée nettoie l'intérieur d'un four, cuisine vide",
  },
  {
    id: "jardin",
    nom: "Jardin",
    texte: "Pelouse tondue, haies taillées, ronces et déchets verts évacués.",
    prix: 320,
    pour: "pour un petit jardin de ville",
    photo: "Photo : haie taillée à moitié, jardin de ville bruxellois",
  },
] as const;

export const telephone = "0400 00 00 00";
export const zone =
  "Les 19 communes de Bruxelles, Waterloo, Braine-l'Alleud, La Hulpe, Rixensart, Wavre et Ottignies-Louvain-la-Neuve.";

// Mockup prices, to confirm with Trousso.
export const tailles = [
  { id: "studio", nom: "Studio", pour: "un studio" },
  { id: "deux", nom: "2 chambres", pour: "un deux chambres" },
  { id: "maison", nom: "Maison 3 chambres", pour: "une maison trois chambres" },
] as const;

type Taille = (typeof tailles)[number]["id"];
export const prix: Record<"vidage" | "nettoyage" | "jardin", Record<Taille, number>> = {
  vidage: { studio: 450, deux: 850, maison: 1600 },
  nettoyage: { studio: 290, deux: 420, maison: 650 },
  jardin: { studio: 320, deux: 320, maison: 480 },
};
