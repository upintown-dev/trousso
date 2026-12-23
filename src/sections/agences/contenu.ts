export const meta = {
  title: "Remise en état de logements pour agences immobilières à Bruxelles",
  description:
    "Vidage, petits travaux, nettoyage et extérieurs entre deux locataires ou avant une vente. Un contact, un devis par bien sous 24\u00a0h, un rapport photo.",
};

export const haut = {
  sur: "Agences immobilières et gestionnaires locatifs",
  titre: "Vos logements prêts entre deux locataires",
  accroche: "Un seul contact pour tous vos biens, et une date de fin écrite dans chaque devis.",
  bouton: "Envoyer un premier bien",
};

// Example only: three properties on the bunch, each with its finish date.
export const biensExemple = [
  { id: "vidage", bien: "Studio, Etterbeek", fin: "Prêt le 9 janvier" },
  { id: "nettoyage", bien: "2 chambres, Ixelles", fin: "Prêt le 15 janvier" },
  { id: "jardin", bien: "Maison, Uccle", fin: "Prêt le 30 janvier" },
] as const;

export const deroule = {
  titre: "Pour un bien, comment ça se passe",
  etapes: [
    {
      titre: "Vous envoyez l'adresse, des photos et la date",
      texte:
        "La date de l'état des lieux, de l'entrée du prochain locataire ou de l'acte. Des photos prises au téléphone suffisent.",
    },
    {
      titre: "Devis écrit sous 24\u00a0h",
      texte: "Ce qui est compris, le prix et la date de fin, pour ce bien.",
    },
    {
      titre: "Nous organisons tout",
      texte: "Vidage, petits travaux, nettoyage et extérieurs : nous fixons l'ordre et faisons passer les équipes.",
    },
    {
      titre: "Le rapport photo",
      texte: "Chaque pièce avant et après, utile pour l'état des lieux. Il ne le remplace pas.",
    },
  ],
};

export const agence = {
  titre: "Ce qui change pour une agence",
  points: [
    {
      nom: "Un devis par bien",
      texte: "Chaque logement a son devis, son prix et sa date de fin. Envoyez-les un par un, ou plusieurs à la fois.",
    },
    {
      nom: "La facture à qui vous voulez",
      texte: "Au nom de l'agence, ou directement au propriétaire. Vous choisissez à chaque devis.",
    },
    {
      nom: "L'accès réglé avec vous",
      texte: "Clés à l'agence, ou ouverture par le locataire ou le propriétaire. Vous n'avez pas à vous déplacer.",
    },
    {
      nom: "Un seul numéro",
      texte: "Toutes vos demandes, pour tous vos biens, au même contact chez Trousso.",
    },
  ],
};

export const prix = {
  titre: "Les mêmes prix pour tout le monde",
  texte:
    "Pas de tarif agence ni de remise au volume : les prix d'entrée du site, et le prix exact dans le devis de chaque bien.",
};

export const questions = {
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
};

export const appel = {
  titre: "Un bien à remettre en état ?",
  texte: "Envoyez l'adresse, quelques photos et la date. Devis écrit sous 24\u00a0h.",
};
