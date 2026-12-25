import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";

type Contenu = {
  meta: { title: string; description: string };
  haut: { sur: string; titre: string; accroche: string; bouton: string; rassure: string; exemple: [string, string] };
  biensExemple: {
    couleur: "orange" | "violet" | "vert";
    photo: "grenier" | "sejour" | "jardin";
    bien: string;
    fin: string;
  }[];
  deroule: { titre: string; etapes: { titre: string; texte: string }[] };
  agence: { titre: string; points: { nom: string; texte: string }[] };
  prixLien: string;
  exempleLien: string;
  prix: { titre: string; texte: string; liste: string };
  questions: { titre: string; liste: { q: string; r: string }[] };
  appel: { titre: string; texte: string };
};

const parLangue = textes<Contenu>({
  fr: {
    meta: {
      title: "Remise en état de logements pour agences immobilières à Bruxelles",
      description:
        "Vidage, petits travaux, nettoyage et extérieurs entre deux locataires ou avant une vente. Un contact, un devis par bien sous 24\u00a0h, un rapport photo.",
    },
    haut: {
      sur: "Agences immobilières et gestionnaires locatifs",
      titre: "Vos logements prêts entre deux locataires",
      accroche: "Un seul contact pour tous vos biens, et une date de fin écrite dans chaque devis.",
      bouton: "Envoyer un premier bien",
      rassure: "Devis gratuit, écrit sous 24\u00a0h, pour chaque bien.",
      exemple: ["Exemple", "trois biens, trois dates"],
    },
    // Example only, marked as such on the page: three properties on the bunch, each with its finish date.
    biensExemple: [
      { couleur: "orange", photo: "grenier", bien: "Studio, Etterbeek", fin: "prêt le 9 janvier" },
      { couleur: "violet", photo: "sejour", bien: "2 chambres, Ixelles", fin: "prêt le 15 janvier" },
      { couleur: "vert", photo: "jardin", bien: "Maison, Uccle", fin: "prêt le 30 janvier" },
    ],
    deroule: {
      titre: "Pour un bien, comment ça se passe",
      etapes: [
        {
          titre: "Vous envoyez l'adresse, des photos et la date",
          texte:
            "La date de l'état des lieux, de l'entrée du prochain locataire ou de l'acte. Des photos prises au téléphone suffisent.",
        },
        { titre: "Devis écrit sous 24\u00a0h", texte: "Ce qui est compris, le prix et la date de fin, pour ce bien." },
        {
          titre: "Nous organisons tout",
          texte:
            "Vidage, petits travaux, nettoyage et extérieurs : nous décidons qui passe quand et envoyons les équipes partenaires.",
        },
        {
          titre: "Le rapport photo",
          texte:
            "Chaque pièce avant et après, à joindre au dossier du bien ou à envoyer au propriétaire. Il ne remplace pas l'état des lieux.",
        },
      ],
    },
    agence: {
      titre: "Ce qui change pour une agence",
      points: [
        {
          nom: "Un devis par bien",
          texte:
            "Chaque logement a son devis, son prix et sa date de fin. Envoyez-les un par un, ou plusieurs à la fois.",
        },
        {
          nom: "La facture à qui vous voulez",
          texte: "Au nom de l'agence, ou directement au propriétaire. Vous choisissez à chaque devis.",
        },
        {
          nom: "L'accès réglé avec vous",
          texte: "Clés à l'agence, ou ouverture par le locataire ou le propriétaire. Vous n'avez pas à vous déplacer.",
        },
        { nom: "Un seul numéro", texte: "Toutes vos demandes, pour tous vos biens, au même numéro :" },
      ],
    },
    prixLien: "Ce que comprend chaque service",
    exempleLien: "Un devis type : 2 chambres à Ixelles, avec la remise",
    prix: {
      titre: "Les mêmes prix pour tout le monde",
      texte:
        "Pas de tarif agence ni de remise au volume : les prix du site, la remise Logement prêt quand un même bien prend trois services, et le prix exact dans le devis de chaque bien.",
      liste: "Prix de départ par service",
    },
    questions: {
      titre: "Vos questions",
      liste: [
        {
          q: "Combien de temps entre la demande et l'intervention ?",
          r: "Le devis écrit arrive sous 24\u00a0h. La date d'intervention se fixe avec vous dans le devis, selon votre date et ce qu'il y a à faire.",
        },
        {
          q: "Faut-il être présent ?",
          r: "Non. Nous réglons l'accès avec vous : clés à l'agence, ou ouverture par le locataire ou le propriétaire. Le rapport photo vous montre le résultat.",
        },
        {
          q: "Qui reçoit la facture ?",
          r: "L'agence ou le propriétaire, comme vous le choisissez dans le devis. Le propriétaire qui paie l'accepte par écrit. La facture arrive avec le rapport photo.",
        },
        {
          q: "Que faites-vous des objets laissés par le locataire ?",
          r: "Argent, papiers, bijoux, photos et clés sont mis de côté, photographiés et rendus contre reçu. Nous ne vidons que si le propriétaire peut en disposer, confirmé par écrit.",
        },
      ],
    },
    appel: {
      titre: "Un bien à remettre en état ?",
      texte: "Envoyez l'adresse, quelques photos et la date. Devis écrit sous 24\u00a0h.",
    },
  },
  nl: {
    meta: {
      title: "Woningen klaarmaken voor immokantoren in Brussel",
      description:
        "Ontruiming, kleine herstellingen, schoonmaak en tuin tussen twee huurders of voor een verkoop. Eén aanspreekpunt, één offerte per pand binnen 24 uur.",
    },
    haut: {
      sur: "Immokantoren en vastgoedbeheerders",
      titre: "Uw panden klaar tussen twee huurders",
      accroche: "Eén aanspreekpunt voor al uw panden, en een vaste einddatum in elke offerte.",
      bouton: "Stuur een eerste pand",
      rassure: "Gratis schriftelijke offerte binnen 24 uur, per pand.",
      exemple: ["Voorbeeld", "drie panden, drie data"],
    },
    biensExemple: [
      { couleur: "orange", photo: "grenier", bien: "Studio, Etterbeek", fin: "klaar op 9 januari" },
      { couleur: "violet", photo: "sejour", bien: "2 slaapkamers, Elsene", fin: "klaar op 15 januari" },
      { couleur: "vert", photo: "jardin", bien: "Huis, Ukkel", fin: "klaar op 30 januari" },
    ],
    deroule: {
      titre: "Zo verloopt het, per pand",
      etapes: [
        {
          titre: "U stuurt het adres, foto's en de datum",
          texte:
            "De datum van de plaatsbeschrijving, van de intrek van de volgende huurder of van de akte. Foto's met uw gsm volstaan.",
        },
        {
          titre: "Schriftelijke offerte binnen 24 uur",
          texte: "Wat inbegrepen is, de prijs en de einddatum, voor dat pand.",
        },
        {
          titre: "Wij regelen alles",
          texte:
            "Ontruiming, kleine herstellingen, schoonmaak en tuin: wij bepalen wie wanneer langskomt en sturen de partnerteams.",
        },
        {
          titre: "Het fotoverslag",
          texte:
            "Elke ruimte voor en na, om bij het dossier van het pand te voegen of naar de eigenaar te sturen. Het vervangt de plaatsbeschrijving niet.",
        },
      ],
    },
    agence: {
      titre: "Wat er verandert voor een immokantoor",
      points: [
        {
          nom: "Eén offerte per pand",
          texte:
            "Elke woning krijgt haar eigen offerte, prijs en einddatum. Stuur ze één voor één, of meerdere tegelijk.",
        },
        {
          nom: "De factuur aan wie u wilt",
          texte: "Op naam van het kantoor, of rechtstreeks aan de eigenaar. U kiest per offerte.",
        },
        {
          nom: "Toegang in overleg",
          texte: "Sleutels op kantoor, of de huurder of eigenaar doet open. U hoeft zich niet te verplaatsen.",
        },
        { nom: "Eén nummer", texte: "Al uw aanvragen, voor al uw panden, op hetzelfde nummer:" },
      ],
    },
    prixLien: "Wat elke dienst omvat",
    exempleLien: "Een voorbeeldofferte: 2 slaapkamers in Elsene, met korting",
    prix: {
      titre: "Dezelfde prijzen voor iedereen",
      texte:
        "Geen kantoortarief en geen volumekorting: de prijzen van de site, de korting Instapklaar wanneer één pand drie diensten neemt, en de exacte prijs in de offerte van elk pand.",
      liste: "Startprijzen per dienst",
    },
    questions: {
      titre: "Uw vragen",
      liste: [
        {
          q: "Hoeveel tijd zit er tussen de aanvraag en de uitvoering?",
          r: "De schriftelijke offerte komt binnen 24 uur. De uitvoeringsdatum spreken we samen af in de offerte, volgens uw datum en wat er moet gebeuren.",
        },
        {
          q: "Moet ik aanwezig zijn?",
          r: "Nee. We spreken de toegang met u af: sleutels op kantoor, of de huurder of eigenaar doet open. Het fotoverslag toont u het resultaat.",
        },
        {
          q: "Wie krijgt de factuur?",
          r: "Het kantoor of de eigenaar, zoals u in de offerte kiest. Een eigenaar die betaalt, gaat daar schriftelijk mee akkoord. De factuur komt samen met het fotoverslag.",
        },
        {
          q: "Wat doen jullie met spullen die de huurder heeft achtergelaten?",
          r: "Geld, papieren, juwelen, foto's en sleutels worden apart gehouden, gefotografeerd en tegen ontvangstbewijs teruggegeven. We maken alleen leeg als de eigenaar erover mag beschikken, schriftelijk bevestigd.",
        },
      ],
    },
    appel: {
      titre: "Een pand om klaar te maken?",
      texte: "Stuur het adres, enkele foto's en de datum. Schriftelijke offerte binnen 24 uur.",
    },
  },
  en: {
    meta: {
      title: "Property turnaround for estate agents in Brussels",
      description:
        "Clearance, small repairs, cleaning and garden work between tenants or before a sale. One contact, one quote per property within 24 hours, a photo report.",
    },
    haut: {
      sur: "Estate agents and property managers",
      titre: "Your properties ready between two tenants",
      accroche: "One contact for all your properties, and a written finish date in every quote.",
      bouton: "Send us a first property",
      rassure: "Free written quote within 24 hours, for each property.",
      exemple: ["Example", "three properties, three dates"],
    },
    biensExemple: [
      { couleur: "orange", photo: "grenier", bien: "Studio, Etterbeek", fin: "ready on 9 January" },
      { couleur: "violet", photo: "sejour", bien: "Two-bed, Ixelles", fin: "ready on 15 January" },
      { couleur: "vert", photo: "jardin", bien: "House, Uccle", fin: "ready on 30 January" },
    ],
    deroule: {
      titre: "How it works for one property",
      etapes: [
        {
          titre: "You send the address, some photos and the date",
          texte:
            "The date of the inspection, of the next tenant's move-in or of the deed. Photos taken on a phone are enough.",
        },
        {
          titre: "Written quote within 24 hours",
          texte: "What is included, the price and the finish date, for that property.",
        },
        {
          titre: "We organise everything",
          texte:
            "Clearance, small repairs, cleaning and garden work: we decide who comes when and send the partner teams.",
        },
        {
          titre: "The photo report",
          texte:
            "Every room before and after, to add to the property file or send to the owner. It does not replace the inventory inspection.",
        },
      ],
    },
    agence: {
      titre: "What changes for an agency",
      points: [
        {
          nom: "One quote per property",
          texte: "Each property has its own quote, price and finish date. Send them one at a time, or several at once.",
        },
        {
          nom: "Invoiced to whoever you choose",
          texte: "In the agency's name, or straight to the owner. You choose for each quote.",
        },
        {
          nom: "Access arranged with you",
          texte: "Keys at the agency, or the tenant or owner lets us in. You do not need to come by.",
        },
        { nom: "One number", texte: "All your requests, for all your properties, on the same number:" },
      ],
    },
    prixLien: "What each service includes",
    exempleLien: "A sample quote: two-bedroom flat in Ixelles, with the discount",
    prix: {
      titre: "The same prices for everyone",
      texte:
        "No agency rate and no volume discount: the prices on this site, the Move-in Ready discount when one property takes three services, and the exact price in each property's quote.",
      liste: "Starting prices by service",
    },
    questions: {
      titre: "Your questions",
      liste: [
        {
          q: "How long between the request and the work?",
          r: "The written quote arrives within 24 hours. The date of the work is agreed with you in the quote, based on your deadline and what needs doing.",
        },
        {
          q: "Do I need to be there?",
          r: "No. We arrange access with you: keys at the agency, or the tenant or owner lets us in. The photo report shows you the result.",
        },
        {
          q: "Who receives the invoice?",
          r: "The agency or the owner, as you choose in the quote. An owner who pays agrees to it in writing. The invoice comes with the photo report.",
        },
        {
          q: "What do you do with things the tenant left behind?",
          r: "Cash, papers, jewellery, photos and keys are set aside, photographed and returned against a receipt. We only clear a property if the owner is entitled to dispose of its contents, confirmed in writing.",
        },
      ],
    },
    appel: {
      titre: "A property to get ready?",
      texte: "Send the address, a few photos and the date. Written quote within 24 hours.",
    },
  },
});

export const contenuAgences = (l: Locale) => parLangue[l];
