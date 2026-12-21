// Placeholder terms for the mockup: TermsView marks every article as provisional until the client sends its own text.
export const conditions: { id: string; titre: string; paragraphes: string[] }[] = [
  {
    id: "objet",
    titre: "Objet",
    paragraphes: [
      "Ces conditions s'appliquent aux prestations de Trousso : vidage, petites réparations, nettoyage et entretien des extérieurs d'un logement, à Bruxelles et dans les communes voisines, avant une visite, une remise des clés ou une vente.",
    ],
  },
  {
    id: "devis-et-prix",
    titre: "Devis et prix",
    paragraphes: [
      "Chaque prestation fait l'objet d'un devis écrit et gratuit, établi après une visite ou à partir des photos envoyées. Il détaille les métiers retenus, l'ordre des étapes et le prix : TVA comprise pour un particulier, hors TVA pour une agence ou un syndic.",
      "Le devis reste valable [durée à confirmer]. Un travail qui n'y figure pas n'est fait qu'après votre accord écrit.",
    ],
  },
  {
    id: "acceptation",
    titre: "Acceptation",
    paragraphes: [
      "Le devis est accepté par écrit, par e-mail, par message ou signé. L'acceptation vaut commande et fixe la date de la visite ou de l'acte, à partir de laquelle chaque étape est planifiée.",
    ],
  },
  {
    id: "acces-et-cles",
    titre: "Accès au logement et clés",
    paragraphes: [
      "Vous nous confiez les clés en main propre ou dans une boîte à clés, le jour 0 indiqué au devis. Les clés portent un numéro, jamais l'adresse du logement. Elles vous sont rendues, ou remises à la personne que vous désignez, à la fin de la prestation.",
      "L'eau et l'électricité restent ouvertes pendant les travaux.",
    ],
  },
  {
    id: "deroulement",
    titre: "Déroulement",
    paragraphes: [
      "Les étapes se suivent dans cet ordre : vidage, réparations, nettoyage, extérieurs. Une difficulté découverte sur place vous est signalée avant d'aller plus loin.",
      "Les objets à garder sont désignés avant le vidage. Le reste est trié pour le don, le recyclage ou le parc à conteneurs.",
    ],
  },
  {
    id: "rapport-photo",
    titre: "Rapport photo",
    paragraphes: [
      "À la fin, vous recevez un rapport photo pièce par pièce qui montre ce qui a été fait. Il vous est envoyé [délai à confirmer] après la dernière étape.",
    ],
  },
  {
    id: "paiement",
    titre: "Paiement",
    paragraphes: [
      "Un acompte de [montant à confirmer] est demandé à l'acceptation du devis. Le solde se paie par virement, [délai à confirmer] après la réception du rapport photo.",
    ],
  },
  {
    id: "annulation",
    titre: "Annulation et report",
    paragraphes: [
      "Vous pouvez annuler ou déplacer la prestation par écrit. Les frais éventuels selon la date de l'annulation sont les suivants : [conditions à confirmer].",
    ],
  },
  {
    id: "responsabilite",
    titre: "Responsabilité et assurances",
    paragraphes: [
      "Trousso est assurée en responsabilité civile professionnelle auprès de [assureur à confirmer].",
      "Les objets de valeur, les papiers et les souvenirs sont à retirer du logement avant le jour 0.",
    ],
  },
  {
    id: "reclamations",
    titre: "Réclamations",
    paragraphes: [
      "Une remarque sur le travail nous parvient par écrit, [délai à confirmer] après le rapport photo, avec des photos si possible. Nous revenons corriger ce qui doit l'être.",
    ],
  },
  {
    id: "donnees-personnelles",
    titre: "Données personnelles",
    paragraphes: ["Les informations reçues servent à préparer et à réaliser la prestation."],
  },
  {
    id: "droit-applicable",
    titre: "Droit applicable",
    paragraphes: [
      "Ces conditions sont soumises au droit belge. En cas de désaccord, une solution à l'amiable est cherchée d'abord, puis les tribunaux de Bruxelles sont compétents. Un consommateur peut aussi s'adresser au Service de médiation pour le consommateur.",
    ],
  },
];
