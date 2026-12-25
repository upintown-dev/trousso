import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";
import { euros, tarifs } from "../../data/tarifs";
import { ordre, servicesDe, type ServiceId } from "../accueil/services";

// The share images (Open Graph): one per main page and language, drawn by src/pages/partage/[id].astro and saved by
// scripts/partage.mjs as public/og/<id>.jpg (French) or public/og/<locale>-<id>.jpg.
export interface Carte {
  id: string;
  langue: Locale;
  sur: string;
  titre: string;
  sous?: string;
  etiquettes: ServiceId[];
  alt: string;
}

export const fichierCarte = (l: Locale, id: string) => (l === "fr" ? `/og/${id}.jpg` : `/og/${l}-${id}.jpg`);

const mots = textes({
  fr: {
    services: "Services",
    zone: "Bruxelles et communes voisines",
    sousService: (prix: string) => `Dès ${prix}, devis gratuit sous 24 h`,
    altService: (titre: string, court: string) =>
      `Trousso, ${titre} : deux étiquettes de porte-clés ${court.toLowerCase()} avec leurs photos`,
    quatre: "Vidage, petits travaux, nettoyage, extérieurs",
    altTrousseau: "Trousso : un trousseau de clés avec les étiquettes vidage, petits travaux, nettoyage et extérieurs",
    defaut: "Votre logement prêt à louer ou à vendre",
    accueil: "Vide maison, débarras et nettoyage en un seul devis",
    accueilSous: "Devis gratuit sous 24 h",
    servicesSur: "Services à Bruxelles",
    servicesTitre: "Quatre services, un seul devis",
    altServices: "Trousso : les quatre services sur un trousseau de clés",
    titres: {
      vidage: "Vidage de logement à Bruxelles",
      travaux: "Petits travaux à Bruxelles",
      nettoyage: "Nettoyage complet à Bruxelles",
      jardin: "Extérieurs à Bruxelles",
    },
    agencesSur: "Agences et gestionnaires",
    agencesTitre: "Vos logements prêts entre deux locataires",
    agencesSous: "Un devis par bien, sous 24 h",
    altAgences: "Trousso pour les agences : un trousseau de clés avec les quatre services",
    blogTitre: "Préparer un logement, dans le bon ordre",
    altBlog: "Trousso, conseils pour préparer un logement",
  },
  nl: {
    services: "Diensten",
    zone: "Brussel en omliggende gemeenten",
    sousService: (prix: string) => `Vanaf ${prix}, gratis offerte binnen 24 uur`,
    altService: (titre: string, court: string) =>
      `Trousso, ${titre}: twee sleutelhangerlabels ${court.toLowerCase()} met hun foto's`,
    quatre: "Ontruiming, herstellingen, schoonmaak, tuin",
    altTrousseau: "Trousso: een sleutelbos met de labels ontruiming, herstellingen, schoonmaak en tuin",
    defaut: "Uw woning klaar om te verhuren of te verkopen",
    accueil: "Woning leegmaken, herstellen en schoonmaken in één offerte",
    accueilSous: "Gratis offerte binnen 24 uur",
    servicesSur: "Diensten in Brussel",
    servicesTitre: "Vier diensten, één offerte",
    altServices: "Trousso: de vier diensten aan een sleutelbos",
    titres: {
      vidage: "Woningontruiming in Brussel",
      travaux: "Kleine herstellingen in Brussel",
      nettoyage: "Grondige schoonmaak in Brussel",
      jardin: "Tuin en terras in Brussel",
    },
    agencesSur: "Immokantoren en beheerders",
    agencesTitre: "Uw panden klaar tussen twee huurders",
    agencesSous: "Eén offerte per pand, binnen 24 uur",
    altAgences: "Trousso voor immokantoren: een sleutelbos met de vier diensten",
    blogTitre: "Een woning klaarmaken, in de juiste volgorde",
    altBlog: "Trousso, tips om een woning klaar te maken",
  },
  en: {
    services: "Services",
    zone: "Brussels and nearby municipalities",
    sousService: (prix: string) => `From ${prix}, free quote within 24 hours`,
    altService: (titre: string, court: string) =>
      `Trousso, ${titre}: two ${court.toLowerCase()} key tags with their photos`,
    quatre: "Clearance, repairs, cleaning, garden",
    altTrousseau: "Trousso: a bunch of keys with the clearance, repairs, cleaning and garden tags",
    defaut: "Your property ready to let or sell",
    accueil: "House clearance, repairs and cleaning in one quote",
    accueilSous: "Free quote within 24 hours",
    servicesSur: "Services in Brussels",
    servicesTitre: "Four services, one quote",
    altServices: "Trousso: the four services on a bunch of keys",
    titres: {
      vidage: "House clearance in Brussels",
      travaux: "Small repairs in Brussels",
      nettoyage: "Deep cleaning in Brussels",
      jardin: "Garden work in Brussels",
    },
    agencesSur: "Estate agents and managers",
    agencesTitre: "Your properties ready between two tenants",
    agencesSous: "One quote per property, within 24 hours",
    altAgences: "Trousso for estate agents: a bunch of keys with the four services",
    blogTitre: "Getting a property ready, in the right order",
    altBlog: "Trousso, advice on getting a property ready",
  },
});

export const cartes = (l: Locale): Carte[] => {
  const m = mots[l];
  const prix = tarifs(l);
  const service = (id: ServiceId): Carte => ({
    id,
    langue: l,
    sur: m.services,
    titre: m.titres[id],
    sous: m.sousService(euros(prix[id].des, l)),
    etiquettes: [id],
    alt: m.altService(m.titres[id], servicesDe(l).find((s) => s.id === id)!.court),
  });
  return [
    { id: "defaut", langue: l, sur: m.zone, titre: m.defaut, sous: m.quatre, etiquettes: ordre, alt: m.altTrousseau },
    {
      id: "accueil",
      langue: l,
      sur: m.zone,
      titre: m.accueil,
      sous: m.accueilSous,
      etiquettes: ordre,
      alt: m.altTrousseau,
    },
    {
      id: "services",
      langue: l,
      sur: m.servicesSur,
      titre: m.servicesTitre,
      sous: m.quatre,
      etiquettes: ordre,
      alt: m.altServices,
    },
    ...ordre.map(service),
    {
      id: "agences",
      langue: l,
      sur: m.agencesSur,
      titre: m.agencesTitre,
      sous: m.agencesSous,
      etiquettes: ordre,
      alt: m.altAgences,
    },
    { id: "blog", langue: l, sur: "Blog", titre: m.blogTitre, etiquettes: ordre, alt: m.altBlog },
  ];
};
