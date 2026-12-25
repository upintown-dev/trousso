import type { Locale } from "../../data/site";
import { accueil, textes } from "../../i18n/langue";
import { servicesDe, type ServiceId } from "../accueil/services";

// The services page orients: one line per trade, then the situations a visitor recognises.
// The detail of each trade (included, excluded, what moves the price) lives in contenu.ts.

const regles = textes<Record<ServiceId, string>>({
  fr: {
    vidage: "Le logement est vidé, de la cave au grenier. Ce qui compte vous est remis.",
    travaux: "Trous, joints, clenches, retouches : les traces d'usage disparaissent.",
    nettoyage: "Prêt à être visité, jusque dans les placards.",
    jardin: "Pelouse, haies et terrasse nettes pour la première visite.",
  },
  nl: {
    vidage: "De woning wordt leeggemaakt, van kelder tot zolder. Wat ertoe doet, krijgt u terug.",
    travaux: "Gaten, voegen, klinken, schilderwerk: de gebruikssporen verdwijnen.",
    nettoyage: "Klaar voor bezichtigingen, tot in de kasten.",
    jardin: "Gazon, hagen en terras verzorgd voor de eerste bezichtiging.",
  },
  en: {
    vidage: "The property is cleared, from cellar to attic. Anything that matters is handed back to you.",
    travaux: "Holes, seals, handles, paint: the signs of wear disappear.",
    nettoyage: "Ready for viewings, right down to the cupboards.",
    jardin: "Lawn, hedges and patio tidy for the first viewing.",
  },
});

export const metiers = (l: Locale) => servicesDe(l).map((s) => ({ ...s, regle: regles[l][s.id] }));

type Situation = {
  id: string;
  court: string;
  titre: string;
  contexte: string;
  etapes: { id: ServiceId; fait: string }[];
  note?: string;
};

const situationsParLangue = textes<Situation[]>({
  fr: [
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
  ],
  nl: [
    {
      id: "vente",
      court: "Een verkoop of verhuur",
      titre: "U verkoopt of verhuurt opnieuw",
      contexte: "De woning moet in de smaak vallen, al op de foto's en bij de eerste bezichtiging.",
      etapes: [
        { id: "vidage", fait: "De kamers worden vrijgemaakt." },
        { id: "travaux", fait: "Kleine gebreken worden hersteld." },
        { id: "nettoyage", fait: "Alles blinkt, ramen inbegrepen." },
        { id: "jardin", fait: "Tuin en terras zien er verzorgd uit." },
      ],
      note: "Alle vier samen: de formule Instapklaar.",
    },
    {
      id: "fin-de-bail",
      court: "Een einde van huur",
      titre: "Uw huurder vertrekt",
      contexte: "Tussen de uitgaande plaatsbeschrijving en de volgende huurder.",
      etapes: [
        { id: "vidage", fait: "Alles wat de huurder heeft achtergelaten, wordt afgevoerd." },
        { id: "travaux", fait: "Gaten gedicht, voegen vernieuwd, schilderwerk bijgewerkt waar nodig." },
        { id: "nettoyage", fait: "Alles wordt schoongemaakt, keuken en badkamer inbegrepen." },
      ],
      note: "We beginnen na de uitgaande plaatsbeschrijving.",
    },
    {
      id: "succession",
      court: "Een nalatenschap",
      titre: "U erft een woning",
      contexte: "Een huis of appartement dat leeg moet voor de verkoop.",
      etapes: [
        {
          id: "vidage",
          fait: "Papieren, foto's en juwelen krijgt u tegen ontvangstbewijs, de rest gaat naar hergebruik of wordt afgevoerd.",
        },
        { id: "nettoyage", fait: "De woning wordt van onder tot boven schoongemaakt." },
        { id: "jardin", fait: "De tuin wordt opgeknapt, als er een is." },
      ],
      note: "Met het schriftelijk akkoord van alle erfgenamen.",
    },
  ],
  en: [
    {
      id: "vente",
      court: "A sale or a new let",
      titre: "You are selling or re-letting",
      contexte: "The property has to appeal from the photos and the first viewing.",
      etapes: [
        { id: "vidage", fait: "The rooms are cleared." },
        { id: "travaux", fait: "Small defects are repaired." },
        { id: "nettoyage", fait: "Everything shines, windows included." },
        { id: "jardin", fait: "Garden and patio look their best." },
      ],
      note: "All four together: the Move-in Ready package.",
    },
    {
      id: "fin-de-bail",
      court: "The end of a tenancy",
      titre: "Your tenant is moving out",
      contexte: "Between the move-out inspection and the next tenant.",
      etapes: [
        { id: "vidage", fait: "Everything the tenant left behind is taken away." },
        { id: "travaux", fait: "Holes filled, seals redone, paint touched up where needed." },
        { id: "nettoyage", fait: "Everything is cleaned, kitchen and bathroom included." },
      ],
      note: "We start after the move-out inspection.",
    },
    {
      id: "succession",
      court: "An estate",
      titre: "You have inherited a home",
      contexte: "A house or a flat to clear before selling it.",
      etapes: [
        {
          id: "vidage",
          fait: "Papers, photos and jewellery are handed to you against a receipt, the rest goes for reuse or is taken away.",
        },
        { id: "nettoyage", fait: "The property is cleaned from top to bottom." },
        { id: "jardin", fait: "The garden is put back in order, if there is one." },
      ],
      note: "With the written agreement of all the heirs.",
    },
  ],
});

export const situations = (l: Locale) => situationsParLangue[l];

/** The quote form of the home page, with these trades ticked. */
export const devisPour = (ids: ServiceId[], l: Locale) => accueil(l, `?metiers=${ids.join(",")}#contact`);
