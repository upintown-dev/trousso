import type { Locale } from "../../data/site";
import { prefixe, textes } from "../../i18n/textes";

// The services page's slug in each language: the same as `slugs.services` in src/i18n/ui.ts (checked in routes.ts).
export const cheminServices = textes({ fr: "services", nl: "diensten", en: "services" });

export type ServiceId = "vidage" | "travaux" | "nettoyage" | "jardin";

/** The order the trades come in, in every language: clear, repair, clean, then outside. */
export const ordre: ServiceId[] = ["vidage", "travaux", "nettoyage", "jardin"];

interface Texte {
  nom: string;
  court: string;
  /** The service page's last URL segment: the same as `urlSlug` in src/content/services/<locale>/<id>.md. */
  slug: string;
  texte: string;
  etape: string;
}

const parLangue = textes<Record<ServiceId, Texte>>({
  fr: {
    vidage: {
      nom: "Vidage et débarras",
      court: "Vidage",
      slug: "vidage",
      texte: "Maison, appartement, cave, grenier, encombrants. Tout est sorti, trié et évacué.",
      etape: "La place est libre.",
    },
    travaux: {
      nom: "Petits travaux",
      court: "Petits travaux",
      slug: "petits-travaux",
      texte: "Trous rebouchés, retouches de peinture, joints refaits, petits remplacements. Pas de rénovation.",
      etape: "Sur des murs dégagés.",
    },
    nettoyage: {
      nom: "Nettoyage complet",
      court: "Nettoyage",
      slug: "nettoyage-complet",
      texte: "Après un déménagement, une fin de bail ou des travaux. Cuisine, sanitaires, vitres, sols.",
      etape: "Après les petits travaux, la poussière part avec.",
    },
    jardin: {
      nom: "Extérieurs",
      court: "Extérieurs",
      slug: "jardin",
      texte: "Pelouse tondue, haies taillées, déchets verts évacués.",
      etape: "En dernier, pour ne rien ramener à l'intérieur.",
    },
  },
  nl: {
    vidage: {
      nom: "Ontruiming",
      court: "Ontruiming",
      slug: "ontruiming",
      texte: "Huis, appartement, kelder, zolder, grofvuil. Alles wordt buitengezet, gesorteerd en afgevoerd.",
      etape: "De ruimte is vrij.",
    },
    travaux: {
      nom: "Kleine herstellingen",
      court: "Herstellingen",
      slug: "kleine-herstellingen",
      texte: "Gaten gedicht, schilderwerk bijgewerkt, voegen vernieuwd, kleine onderdelen vervangen. Geen renovatie.",
      etape: "Op muren die vrij zijn.",
    },
    nettoyage: {
      nom: "Grondige schoonmaak",
      court: "Schoonmaak",
      slug: "grondige-schoonmaak",
      texte: "Na een verhuis, op het einde van een huurcontract of na werken. Keuken, sanitair, ramen, vloeren.",
      etape: "Na de herstellingen, zodat ook het stof verdwijnt.",
    },
    jardin: {
      nom: "Tuin en terras",
      court: "Tuin",
      slug: "tuin",
      texte: "Gazon gemaaid, hagen gesnoeid, groenafval afgevoerd.",
      etape: "Als laatste, zodat er niets meer naar binnen komt.",
    },
  },
  en: {
    vidage: {
      nom: "House clearance",
      court: "Clearance",
      slug: "house-clearance",
      texte: "House, flat, cellar, attic, bulky items. Everything is carried out, sorted and taken away.",
      etape: "The space is clear.",
    },
    travaux: {
      nom: "Small repairs",
      court: "Repairs",
      slug: "small-repairs",
      texte: "Holes filled, paint touched up, seals redone, small parts replaced. No renovation work.",
      etape: "On walls that are clear.",
    },
    nettoyage: {
      nom: "Deep cleaning",
      court: "Cleaning",
      slug: "deep-cleaning",
      texte: "After a move, at the end of a tenancy or after building work. Kitchen, bathroom, windows, floors.",
      etape: "After the repairs, so the dust goes too.",
    },
    jardin: {
      nom: "Garden and outdoors",
      court: "Garden",
      slug: "garden",
      texte: "Lawn mowed, hedges trimmed, green waste taken away.",
      etape: "Last, so nothing gets carried back inside.",
    },
  },
});

/** The four trades in a language, in order, each with the path of its page. */
export const servicesDe = (l: Locale) =>
  ordre.map((id) => ({
    id,
    ...parLangue[l][id],
    page: `${prefixe(l)}/${cheminServices[l]}/${parLangue[l][id].slug}`,
  }));

export const slugService = (id: ServiceId, l: Locale) => parLangue[l][id].slug;

/** The four trades together, with the discount. */
export const formuleDe = (l: Locale) => ({
  nom: textes({ fr: "Logement prêt", nl: "Instapklaar", en: "Move-in Ready" })[l],
  page: `${prefixe(l)}/${cheminServices[l]}`,
});
