# Design : Trousso

Maquette validée par Raphael le 20/12/2026 (couches dans `REVUES.md`, visiteur et parcours dans `FONDATIONS.md`).

## L'idée

Le trousseau de clés. L'étiquette de porte-clés (carton blanc derrière une fenêtre, trou en haut, case à cocher) est l'objet de toute la page :

- haut : quatre étiquettes photo pendues à l'anneau, une par service. C'est une image : rien ne se coche ;
- Logement prêt : quatre cartes identiques, chacune une étiquette de la couleur du service, avec son trou et le numéro de l'étape ;
- déroulement : une frise par jour à partir de la date de visite. Au jour 0, l'étiquette transparente des clés (N° 27, date d'accès, façons d'entrer) ; puis les étiquettes de couleur numérotées, étalées sur leurs jours, jusqu'à « Votre visite ».

Le trousseau place ses étiquettes en éventail d'après leur rang (`--k`, `--pas`, `--angle`). Un numéro et une couleur par service, les mêmes sur les cartes et dans la frise.

Une nouvelle section reprend l'étiquette ou ne montre aucun objet. Jamais d'autre objet décoratif.

## Couleurs

| Rôle             | Valeur                               |
| ---------------- | ------------------------------------ |
| Panneaux         | lavande `#d9cffb`, pâle `#f5f2ff`    |
| Texte            | encre `#211838`, gris `#574d70`      |
| Bouton et vidage | orange `#ff7a2b`, texte encre dessus |
| Nettoyage        | violet `#7a5cf0`                     |
| Réparations      | bleu `#5e99f2`                       |
| Extérieurs       | vert `#35b36b`                       |
| Focus            | `#5b3fd6`                            |

Une couleur par service, partout (étiquette du haut, carte, frise, case du formulaire). Sur le violet, le petit texte est blanc (encre : 3,7:1). Le panneau du délai et le pied sont en encre.

## Forme et texte

- Police Paloma : 400 pour le texte, 500 pour les libellés, 800 pour les titres. Un seul titre géant, en haut.
- Coins 28 px pour les panneaux, 14 px pour les boutons. Le bouton orange porte le trou blanc de l'étiquette.
- Pas de tableau : prix en étiquettes, horaires en liste par jour.
- La date (« Donnez-nous une date, pas un planning ») : l'étiquette pâle à coins coupés côté trou et œillet porte le champ de date du visiteur et la réponse « Tout est prêt la veille », la date en grand.
- Listes qui s'ouvrent (date, communes) : panneau blanc, coins 20 px, anneau lavande et ombre, lignes de 48 px au moins, survol pâle, choix en lavande. Zones de dépôt et cases « ajouter » : bordure pointillée, fond pâle.

## Photos

Réglage `naturel`. 35 mm, lumière du jour claire, quelqu'un au travail dans un logement bruxellois. Toutes les photos de la maquette sont générées : aucune n'est présentée comme l'équipe ou un chantier de Trousso. L'avant-après est marqué « Exemple de rapport » et attend de vraies photos.

## Mouvement

Une seule courbe (`--ease-out`).

- Arrivée : le texte et les boutons du haut sont là tout de suite ; l'anneau apparaît en fondu (0,6 s) et les quatre étiquettes tombent dessus l'une après l'autre (90 ms d'écart), puis se balancent jusqu'à l'arrêt (2,1 s en tout). Le tour de chaque étiquette vient d'un temps d'attente au début de l'animation, avec un délai négatif : Safari retient les délais positifs jusqu'à la fin du chargement, jamais les négatifs. Dans le pire cas, les étiquettes sont déjà en place, jamais cachées.
- Toutes les pages arrivent de la même façon que l'accueil : le texte du haut monte (0,8 s), la photo ou l'anneau apparaît en fondu, et sur /services les étiquettes tombent sur l'anneau comme sur l'accueil. Pages de service, blog, articles et pages légales : texte et photo seulement.
- Au survol, une étiquette du haut se balance : l'animation tourne sur l'étiquette, jamais sur son crochet, pour ne pas relancer la chute. L'étiquette de la date d'accès balance une fois en entrant.
- La poignée de l'avant-après fait un aller-retour une fois, sauf si on l'a touchée.
- Ombres : une seule lumière, en haut un peu à gauche (`--lumiere`, 10°). Le trousseau entier porte l'ombre sur le mur (une seule, pas de taches où les pièces se recouvrent) ; chaque étiquette et la clé gardent une ombre courte, compensée par leur angle (`--tourne`, `--chute`, `--balance`, `--tourne-cle`), pour tomber toujours dans la même direction, y compris pendant la chute et le balancement. Le survol et le balancement font varier ces angles. La chute d'arrivée fait exception : elle tourne l'étiquette par `transform`, que le téléphone anime sans recalculer les ombres à chaque image (avec les angles, elle saccadait sur téléphone) ; l'ombre courte ne suit pas pendant ces deux secondes, ça ne se voit pas.
- Le reste apparaît simplement au défilement.
- Mouvement réduit : tout visible, rien ne bouge.

## Téléphone

Deux boutons sur une ligne en haut (devis et téléphone ; WhatsApp seulement dans le bouton rond et le contact). Les cartes défilent de côté. La frise devient verticale, un jour par ligne, et l'étiquette transparente devient une carte blanche. Le formulaire passe avant les coordonnées, en une colonne ; la liste des communes laisse place à une phrase. Pas de barre fixe : un bouton rond orange flottant, caché tant que le bouton du haut, le contact ou le pied sont visibles, et pendant qu'on descend la page (il ne cache jamais le texte qu'on lit) ; il revient dès qu'on remonte. Dans le formulaire, les quatre services tiennent sur deux rangées, sans défilement.

## Section de la date (accueil)

Remplace « Dans le bon ordre » (refusé : ordre figé, étapes). Panneau encre entre Logement prêt et le rapport photo. À gauche le titre, la phrase (l'ordre des équipes est le travail de Trousso) et trois engagements à œillet pâle ; à droite l'étiquette de papier, droite (un champ penché se lit de travers), avec le sélecteur de date, la veille ouvrable en grand et « Un devis pour cette date », qui reporte la date dans le formulaire. Sur téléphone, l'étiquette suit le titre, les engagements viennent après. Moins de trois jours : « appelez-nous plutôt ». Jamais d'ordre des services ni de durées affichés.

## Prix

Une seule source, `src/data/tarifs.ts`, un seul format (`tarifs`) : pour chaque service le prix d'entrée (« dès »), une ligne d'unité dessous, et pour le vidage un repère de volume (ce que font 3 m³). Le prix au m³ n'existe qu'à un endroit (`vidage.parM3`). Les cartes de l'accueil, /services, les pages de service et les articles le lisent tous ; sur l'accueil, les quatre prix sont à la même hauteur. Remise Logement prêt (5 % dès trois services) et exemple chiffré calculés à partir de ces tarifs : sous-total, remise en ligne, puis « Total » en grand, le montant réellement payé. Pas de filet entre les lignes. Plus de taille de logement ni de total d'office. Sous les prix, la même ligne partout : « Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos. » Jamais TVAC, HTVA ou hors TVA. Pas d'assurance revendiquée tant qu'elle n'est pas vérifiée.

## Section des clés (accueil)

Entre le rapport photo et les questions : « Vos clés et vos affaires, entre de bonnes mains ». Panneau lavande, titre à gauche et intro à droite, trois colonnes de texte (Vos clés, Ce que nous retrouvons, Qui vient ; pas de boîte à clés tant que le système n'est pas choisi), sans image. Chaque colonne est nommée par l'étiquette de papier blanche (`Marque`, couleur « blanc »), inclinée, l'œillet percé jusqu'au lavande : elle ne doit jamais ressembler à un bouton. Texte tiré des conditions générales (articles 5.3 et 12).

## Page /services

- Haut : la version courte de celui de l'accueil. Le visiteur choisit son cas (fin de bail, succession, vente ou location, je ne sais pas) ; le trousseau ne garde que les étiquettes utiles. Sous les choix, seulement les étapes numérotées dans la couleur de chaque service et un bouton, sur le lavande, sans carte. Les étiquettes sont agrandies autour de leur trou (`--taille`) : l'anneau reste petit à côté d'elles.
- Une fiche par service, sur fond pâle : l'étiquette penchée à gauche (photo, numéro, couleur), puis dans cet ordre le titre (lien vers la page du service quand elle existe), la promesse, ce qui est compris, les conditions en gris, et un pied avec « À partir de », le prix en grand, son unité et « Devis pour ce service ». Le prix vient toujours après ce qu'on achète.
- Prix d'entrée avec leur unité, tous dans `src/data/tarifs.ts` : « jusqu'à 3 m³ », « pour 2 heures », « minimum », « jusqu'à 50 m² », et dessous une ligne grise qui explique le calcul. Prix finaux : jamais « TVAC » ni « HTVA », le même prix pour un particulier et un professionnel. Une seule ligne après les fiches : « Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos. »
- Libellés des étiquettes sur une ligne : « Petits travaux » est le plus long, il fixe la taille du texte.
- Fin de page : questions, panneau d'appel et pied de l'accueil.
- Pas de ligne de séparation sur les pages de services : l'espace et les fonds pâles séparent.

## Blog (/blog et un article)

- Liste : un haut lavande court, le titre à gauche, l'intro à droite, sans filtre (retiré à la demande de Raphael). Les petites étiquettes papier à œillet (`conseils/Marque.astro`), pleines à la couleur du service, nomment le service de chaque article. Puis l'article à la une sur fond pâle (grande photo, étiquette, titre lien, extrait), puis la grille des autres (`conseils/Carte.astro`). Fin : panneau d'appel et pied.
- Article : haut lavande construit comme la page d'un service : à gauche le fil (Blog / service), le titre, le chapeau, la date et le temps de lecture ; à droite la grande photo de l'article, avec l'étiquette porte-clés du service (« Service / Vidage ») pendue à son coin, qui mène à la page du service. Puis la colonne de lecture (44rem) : sommaire sur fond pâle, texte, puces en œillets et étapes numérotées à la couleur du service. À droite du texte, une carte collante (demande de Raphael) : petite étiquette avec la grande photo du service (jamais une couverture d'article), « On peut s'en charger », le service, le prix d'entrée en grand, devis, lien vers le service. Sous 1100 px, la carte suit le texte et ne colle plus. Puis questions, « À lire ensuite » sur fond pâle, panneau d'appel et pied sans bouton flottant.
- Seule la carte de l'offre colle, et seulement à côté du texte.
- Les articles en brouillon (`draft: true`) sont visibles sur la maquette, jamais en production.

## Pied de page

Fond encre, trois colonnes (une sur téléphone) : la marque, sa phrase et les horaires ; les services, chacun avec l'œillet de l'étiquette à sa couleur ; « Trousso » (devis, questions, blog). Pas de liste de communes (retirée à la demande de Raphael). En bas, sans filet : © année, numéro BCE, liens légaux. Ni téléphone, ni WhatsApp, ni e-mail : ils sont dans le contact et le panneau d'appel juste au-dessus.

## Trousseau de /services

Les étiquettes y sont agrandies (`--taille`) : pour que leur petit anneau passe toujours dans le grand, elles restent proches du milieu (`--pas` faible, jamais multiplié par `--taille`) et s'ouvrent en éventail par l'angle (`--angle`). Vérifier les trois cas (fin de bail, succession, vente) à chaque changement.

« Une vente ou une location » vient en premier et est ouvert à l'arrivée : c'est le cas que Trousso veut le plus (agences, vendeurs). `?cas=` choisit encore un autre cas.

## Page d'un service

« Comment ça se passe » : une étape par ligne, pour que la colonne descende aussi bas que la fiche prix à côté (étiquette de 220 px). Pas de grand vide sous les étapes.

## Page /agences

Pour les agences immobilières et les gestionnaires locatifs, aussi envoyée en prospection. Textes dans `src/sections/agences/contenu.ts`, prix dans `src/data/tarifs.ts`.

- Haut : la version courte de l'accueil. Le trousseau porte trois biens d'exemple, chacun avec sa date de fin (« Studio, Etterbeek, prêt le 9 janvier »), légendés « Exemple · trois biens, trois dates ». Jamais de vrais clients, de logos, de témoignages ni de chiffres.
- « Ce qui change pour une agence » : 2 × 2 cartes pâles, chacune nommée par l'étiquette blanche.
- Déroulé d'un bien sur panneau encre : les quatre étapes accrochées à un fil (œillets pâles, pas de numéros), le rapport photo de l'accueil en face (`RapportVues`, même composant). Sur l'encre, le choix de pièce s'inverse : pâle quand il est choisi.
- « Les mêmes prix pour tout le monde » : quatre cartes bordées de la couleur du service, l'étiquette couleur pour le nom, le prix d'entrée et son unité ; elles défilent de côté sur téléphone. Pas de tarif agence ni de remise au volume ; la remise Logement prêt vaut bien par bien.
- Fin de page : FAQ courte, le formulaire de l'accueil titré « Un bien à remettre en état ? », le pied. « Agences » est dans le menu et dans le pied.
- Sur téléphone, « Ce qui change pour une agence » tient dans une seule carte pâle : les quatre points s'y suivent, au lieu de quatre cartes sur deux écrans.

## Page 404

Construite au build (images prêtes), les anciennes adresses sont redirigées par `server.mjs`. Haut lavande court comme l'accueil : « Page introuvable », « Cette clé n'ouvre aucune porte », retour à l'accueil et téléphone. À droite, le trousseau : ses quatre étiquettes sont les quatre services (photo, nom, prix d'entrée, flèche), chacune un lien vers sa page. Sur téléphone, le trousseau vient juste sous le titre. Pas de panneau d'appel ni de bouton flottant : la page s'arrête sur le pied.

## Images de partage (en attente de validation)

Structure B, 1200 × 630, rendues par la route de développement `/partage/<id>` : fond lavande, au centre le logo, une pastille encre (« Services », « Blog », la zone ou le public), le titre en grand et une ligne en encre (prix d'entrée et devis gratuit sous 24 h sur les services, « Devis gratuit sous 24 h » sur l'accueil). De chaque côté un trousseau ; la clé seulement à droite, pointée hors du cadre. Quatre étiquettes sur les pages générales, le même service des deux côtés (ses deux photos, anneau plus petit) sur une page de service. Le carré central (630 px) ne contient que le texte. Le prix sur l'image se régénère si un tarif change. Textes dans `src/sections/partage/cartes.ts`. Articles : l'image par défaut.
