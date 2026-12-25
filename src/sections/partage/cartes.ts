import { services, type ServiceId } from "../accueil/services";
import { euros, tarifs } from "../../data/tarifs";

// The share images (Open Graph): one per main page, drawn by src/pages/partage/[id].astro and saved by scripts/partage.mjs.
export interface Carte {
  id: string;
  sur: string;
  titre: string;
  sous?: string;
  etiquettes: ServiceId[];
  alt: string;
}

const tous = services.map((s) => s.id);

const service = (id: ServiceId, titre: string): Carte => {
  const s = services.find((x) => x.id === id)!;
  return {
    id,
    sur: "Services",
    titre,
    sous: `Dès ${euros(tarifs[id].des)}, devis gratuit sous 24 h`,
    etiquettes: [id],
    alt: `Trousso, ${titre} : deux étiquettes de porte-clés ${s.court.toLowerCase()} avec leurs photos`,
  };
};

export const cartes: Carte[] = [
  {
    id: "defaut",
    sur: "Bruxelles et communes voisines",
    titre: "Votre logement prêt à louer ou à vendre",
    sous: "Vidage, petits travaux, nettoyage, extérieurs",
    etiquettes: tous,
    alt: "Trousso : un trousseau de clés avec les étiquettes vidage, petits travaux, nettoyage et extérieurs",
  },
  {
    id: "accueil",
    sur: "Bruxelles et communes voisines",
    titre: "Vide maison, débarras et nettoyage en un seul devis",
    sous: "Devis gratuit sous 24 h",
    etiquettes: tous,
    alt: "Trousso : un trousseau de clés avec les étiquettes vidage, petits travaux, nettoyage et extérieurs",
  },
  {
    id: "services",
    sur: "Services à Bruxelles",
    titre: "Quatre services, un seul devis",
    sous: "Vidage, petits travaux, nettoyage, extérieurs",
    etiquettes: tous,
    alt: "Trousso : les quatre services sur un trousseau de clés",
  },
  service("vidage", "Vidage de logement à Bruxelles"),
  service("travaux", "Petits travaux à Bruxelles"),
  service("nettoyage", "Nettoyage complet à Bruxelles"),
  service("jardin", "Extérieurs à Bruxelles"),
  {
    id: "agences",
    sur: "Agences et gestionnaires",
    titre: "Vos logements prêts entre deux locataires",
    sous: "Un devis par bien, sous 24 h",
    etiquettes: tous,
    alt: "Trousso pour les agences : un trousseau de clés avec les quatre services",
  },
  {
    id: "blog",
    sur: "Blog",
    titre: "Préparer un logement, dans le bon ordre",
    etiquettes: tous,
    alt: "Trousso, conseils pour préparer un logement",
  },
];
