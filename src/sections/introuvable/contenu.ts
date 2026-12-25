import type { Locale } from "../../data/site";
import { textes } from "../../i18n/langue";

const parLangue = textes({
  fr: {
    meta: {
      title: "Page introuvable",
      description: "Cette adresse ne mène à aucune page du site. Retrouvez nos services ou appelez-nous.",
    },
    haut: {
      sur: "Page introuvable",
      titre: "Cette clé n'ouvre aucune porte",
      accroche:
        "Le lien est peut-être ancien, ou l'adresse mal tapée. Les bonnes portes sont sur le trousseau : touchez un service pour ouvrir sa page.",
      accueil: "Retour à l'accueil",
      services: "Nos services",
      des: "dès",
    },
  },
  nl: {
    meta: {
      title: "Pagina niet gevonden",
      description: "Dit adres leidt naar geen enkele pagina van de site. Bekijk onze diensten of bel ons.",
    },
    haut: {
      sur: "Pagina niet gevonden",
      titre: "Deze sleutel past op geen enkele deur",
      accroche:
        "De link is misschien oud, of het adres is verkeerd getypt. De juiste deuren hangen aan de sleutelbos: tik op een dienst om de pagina te openen.",
      accueil: "Terug naar de startpagina",
      services: "Onze diensten",
      des: "vanaf",
    },
  },
  en: {
    meta: {
      title: "Page not found",
      description: "This address does not lead to any page on the site. Find our services or give us a call.",
    },
    haut: {
      sur: "Page not found",
      titre: "This key doesn't open any door",
      accroche:
        "The link may be old, or the address mistyped. The right doors are on the key ring: tap a service to open its page.",
      accueil: "Back to the home page",
      services: "Our services",
      des: "from",
    },
  },
});

export const contenuIntrouvable = (l: Locale) => parLangue[l];
