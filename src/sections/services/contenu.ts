import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";
import type { ServiceId } from "../accueil/services";

type Detail = { promesse: string; compris: string[]; horsCadre?: string; prixDepend: string };

// What each service includes, from the terms (articles 1.2, 1.4, 4.1, 12). For the service pages.
const parLangue = textes<Record<ServiceId, Detail>>({
  fr: {
    vidage: {
      promesse: "La place est libre, de la cave au grenier.",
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
      compris: [
        "Trous rebouchés, plâtre abîmé réparé",
        "Retouches de peinture là où il faut",
        "Clenche changée, joint refait, tringle fixée",
        "Petit matériel compris",
      ],
      horsCadre: "Pièces entières à repeindre, électricité, gaz et plomberie",
      prixDepend: "Le nombre de petites réparations et le temps qu'elles demandent.",
    },
    nettoyage: {
      promesse: "Prêt pour les visites, jusque dans les placards.",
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
      compris: [
        "Pelouse tondue et bordures nettes",
        "Haies taillées",
        "Terrasse et allée nettoyées",
        "Déchets verts évacués",
      ],
      horsCadre: "Abattage et élagage d'arbres, qui demandent un permis à Bruxelles",
      prixDepend: "La surface du jardin et la hauteur des haies.",
    },
  },
  nl: {
    vidage: {
      promesse: "Van kelder tot zolder: de ruimte is vrij.",
      compris: [
        "Meubels, elektrische toestellen en grofvuil buitengezet, kelder en zolder inbegrepen",
        "Papieren, foto's, juwelen en sleutels apart gehouden en tegen ontvangstbewijs overhandigd",
        "Wat nog bruikbaar is, gaat naar hergebruik, de rest naar een erkende verwerker",
        "Afvoer en verwerking van het afval zitten in de prijs",
      ],
      horsCadre: "Asbest, chemische producten en gasflessen",
      prixDepend: "Het volume, de verdieping, de lift en de parkeermogelijkheden.",
    },
    travaux: {
      promesse: "De sporen van de vorige bewoners verdwijnen.",
      compris: [
        "Gaten gedicht, beschadigd pleisterwerk hersteld",
        "Schilderwerk bijgewerkt waar nodig",
        "Klink vervangen, voeg vernieuwd, gordijnroede opgehangen",
        "Klein materiaal inbegrepen",
      ],
      horsCadre: "Volledige kamers schilderen, elektriciteit, gas en loodgieterij",
      prixDepend: "Het aantal kleine herstellingen en de tijd die ze vragen.",
    },
    nettoyage: {
      promesse: "Klaar voor bezichtigingen, tot in de kasten.",
      compris: [
        "Keuken: oven, dampkap, koelkast en kasten, binnen en buiten",
        "Badkamer en toilet ontkalkt",
        "Ramen en kozijnen, plinten, bovenkant van deuren",
        "Vloeren gedweild, kamer per kamer",
      ],
      prixDepend: "De oppervlakte en de staat: na werken ligt er meer stof.",
    },
    jardin: {
      promesse: "Een verzorgde tuin vanaf de eerste bezichtiging.",
      compris: [
        "Gazon gemaaid en boorden netjes",
        "Hagen gesnoeid",
        "Terras en oprit schoongemaakt",
        "Groenafval afgevoerd",
      ],
      horsCadre: "Bomen vellen of snoeien, waarvoor in Brussel een vergunning nodig is",
      prixDepend: "De oppervlakte van de tuin en de hoogte van de hagen.",
    },
  },
  en: {
    vidage: {
      promesse: "The space is clear, from cellar to attic.",
      compris: [
        "Furniture, appliances and bulky items carried out, cellar and attic included",
        "Papers, photos, jewellery and keys set aside and handed back against a receipt",
        "Anything still usable goes for reuse, the rest to a licensed facility",
        "Removal and disposal of waste included in the price",
      ],
      horsCadre: "Asbestos, chemicals and gas bottles",
      prixDepend: "The volume, the floor, whether there is a lift and where we can park.",
    },
    travaux: {
      promesse: "The marks of past tenants disappear.",
      compris: [
        "Holes filled, damaged plaster repaired",
        "Paint touched up where needed",
        "Door handle replaced, seal redone, curtain rail fixed",
        "Small materials included",
      ],
      horsCadre: "Repainting whole rooms, electrics, gas and plumbing",
      prixDepend: "The number of small repairs and the time they take.",
    },
    nettoyage: {
      promesse: "Ready for viewings, right down to the cupboards.",
      compris: [
        "Kitchen: oven, hood, fridge and cupboards, inside and out",
        "Bathroom and toilet descaled",
        "Windows and frames, skirting boards, tops of doors",
        "Floors washed, room by room",
      ],
      prixDepend: "The size and the condition: after building work, there is more dust.",
    },
    jardin: {
      promesse: "A tidy garden from the very first viewing.",
      compris: ["Lawn mowed and edges trimmed", "Hedges cut", "Patio and path cleaned", "Green waste taken away"],
      horsCadre: "Felling or pruning trees, which needs a permit in Brussels",
      prixDepend: "The size of the garden and the height of the hedges.",
    },
  },
});

export const details = (l: Locale) => parLangue[l];

const questionsParLangue = textes<{ q: string; r: string }[]>({
  fr: [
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
      q: "Vous travaillez pour les agences immobilières ?",
      r: "Oui, pour les agences et les gestionnaires locatifs. Un devis par bien, et le rapport photo à transmettre au propriétaire.",
    },
  ],
  nl: [
    {
      q: "Kan ik maar één dienst nemen?",
      r: "Ja, elke dienst kunt u apart bestellen. Neemt u er meerdere, dan leggen wij de volgorde en de planning voor u vast.",
    },
    {
      q: "Kan de prijs onderweg nog veranderen?",
      r: "De prijs in de offerte ligt vast. Ziet de woning er heel anders uit dan op de foto's, dan tonen we u dat en stellen we een aanvulling voor: zonder uw schriftelijk akkoord wordt niets aangerekend.",
    },
    {
      q: "Wie komt er in de woning?",
      r: "Partnerbedrijven die wij zelf kiezen. U krijgt vooraf hun naam en de datum waarop ze langskomen, en wij blijven uw enige aanspreekpunt.",
    },
    {
      q: "Werken jullie ook voor immokantoren?",
      r: "Ja, voor immokantoren en vastgoedbeheerders. Eén offerte per pand, en een fotoverslag om aan de eigenaar te bezorgen.",
    },
  ],
  en: [
    {
      q: "Can I book just one service?",
      r: "Yes, each service can be booked on its own. If you take several, we set the order and the schedule for you.",
    },
    {
      q: "Can the price change along the way?",
      r: "The quoted price is fixed. If the property is very different from the photos, we show you and suggest an addition: nothing is charged without your written agreement.",
    },
    {
      q: "Who comes into the property?",
      r: "Partner companies we choose ourselves. You get their name and the date they will come before the work starts, and we remain your only contact.",
    },
    {
      q: "Do you work for estate agents?",
      r: "Yes, for letting agents and property managers. One quote per property, and a photo report to pass on to the owner.",
    },
  ],
});

export const questions = (l: Locale) => questionsParLangue[l];
