# Revues

## Couche 2 : la structure

**Directeur, 20/12/2026 : on montre**, avec A en recommandation.

Corrigé après son avis et celui du visiteur test (gestionnaire locatif), qui choisit A aussi :

- services, prix et cases répétés deux fois : le haut de page sert à choisir, la section suivante donne le prix selon la taille du logement ;
- « Vos clés » et « Des équipes partenaires » fusionnées en « Qui entre chez vous, et avec quelles clés » (prise à B), remontée juste après les prix ;
- l'étiquette de clé revient dans la section du délai, et la date choisie arrive dans le formulaire ;
- une seule promesse de délai : devis écrit sous 48 h. Prix et délai parlent tous deux d'un deux chambres par défaut ;
- sur téléphone, les clés sont dans le premier écran.

Laissé :

- références et avis : Trousso démarre, rien n'est inventé ;
- offre pour un parc de logements : pour la page « Agences et gestionnaires ».

**Raphael, 20/12/2026 :** « Partons sur le A »

## Couche 3 : le style

**Directeur, 20/12/2026 : on montre.**

Corrigé après son avis :

- le trou de la clé a un vrai bord, l'anneau y passe sans coupure ;
- panneau sombre : l'étiquette ne touche plus le bord, la date de visite descend en bas à gauche ;
- en 1280, « fin. » ne reste plus seul et l'étiquette ne passe plus sur le titre.

À reprendre à l'habillage :

- la section des prix doit porter l'étiquette et la couleur du service ;
- l'étiquette de la date est orange comme le vidage : lui donner une autre couleur ;
- sur téléphone, montrer les noms et les cases des étiquettes dès le premier écran.

**Raphael, 20/12/2026 :** « Top c'est très bien on peut continuer »

Polices : les fichiers Paloma restent hors du dépôt, qui est public, tant que la licence n'est pas vérifiée pour ce cas. La branche n'est pas poussée d'ici là : sans eux, `/style` ne se construit pas.

## Couche 4 : l'habillage et les photos

**Directeur, 20/12/2026 : on montre.**

Corrigé après son avis et celui du visiteur test (gestionnaire locatif, qui continue et penche pour demander un devis) :

- les prix sont devenus de vraies étiquettes : trou, carton blanc, case cochée, prix ;
- étiquettes du formulaire recomposées, texte centré et prix plus gros ;
- sur téléphone, le formulaire arrive avant le numéro et les horaires ;
- étiquette de la date, N° 27 et trousseau ne frôlent plus les bords ;
- horaires présentés par jour ; bouton « Poser une question » sous le titre des questions.

Laissé :

- la date du panneau sombre n'arrive dans le formulaire que si le visiteur la choisit : la date affichée au départ est un exemple ;
- le visiteur test cherche un numéro de TVA, une assurance et des avis : à demander au client, rien n'est inventé ;
- le visiteur test ne sait pas si les étiquettes se cliquent : à montrer par le mouvement, à la couche 5.

Photos : 12 images générées sur 12. L'avant-après est marqué « Exemple de rapport » ; de vraies photos devront le remplacer.

**Raphael, 20/12/2026 :** « On garde tout et on passe aux animations »

## Couche 5 : animations

Un seul rythme, une seule sortie (`--ease-out`). L'idée porte le mouvement principal : à l'arrivée, les trois étiquettes tombent sur l'anneau et se balancent (1,7 s, le bouton reste utilisable tout de suite). Quand on coche une étiquette, elle se balance. Le N° 27 et la date limite se balancent une fois en entrant. La poignée de l'avant-après fait un aller-retour une fois. Le reste apparaît simplement. Avec le mouvement réduit, tout est visible et rien ne bouge.

**Directeur, 20/12/2026 : on montre.**

Corrigé après son avis :

- la chute ne part qu'une fois les images prêtes, elle tombe de plus haut : visible dans le film en 1648 et en 390 ;
- après l'arrivée, la case vide « Jardin » s'entoure deux fois d'orange pour montrer qu'on peut cocher ;
- bouton flottant caché à l'arrivée sur téléphone.

Laissé : le N° 27 vu vide dans un film n'est pas reproduit (texte présent à chaque image après défilement).

**Raphael, 20/12/2026 :** « Oui je valide »

## Reprise du 21/12/2026 : structure grise

La refonte de la nuit (nouvelle offre) est refusée : « un peu bordélique. On a des éléments qui se répètent, des éléments qui prennent beaucoup de place, une mauvaise organisation ». Nouvelle structure en gris sur `/structure` : Haut, Logement prêt (offre et 4 cartes identiques), Déroulement (frise par jour avec le N° 27 au jour 0), Rapport photo, Pour qui, Questions, Contact.

**Directeur, 21/12/2026 : on montre.**

Corrigé après son avis et le test visiteur :

- « un seul devis » et le rapport photo ne sont plus répétés dans Logement prêt ;
- le pied ne redonne plus téléphone, WhatsApp et e-mail ; la colonne de coordonnées reste visible à côté du formulaire ;
- « Vous êtes » remplacé par le même interrupteur « Agence ou syndic : prix hors TVA » que dans le bandeau, synchronisé ;
- la case « suite » de la frise nomme le métier et le jour (« Réparations, jour 2 ») ;
- une ligne dit que le prix final se fixe sur photos ou après visite (le visiteur se demandait ce que vaut le « dès ») ;
- place laissée sous le bouton flottant sur téléphone.

Question laissée à Raphael : garder « Pour qui ».

**Raphael, 21/12/2026 :** structure validée sur le fond, avec des retouches. « Soit on tranche sur whatsapp ou soit sur le numéro ». Faites : deux boutons seulement en haut (devis et téléphone, sur une ligne) et une ligne discrète dessous ; énumération « vidé, réparé, nettoyé » une seule fois ; numéro d'étape et couleur sur l'étiquette des cartes, repris dans la frise ; « Pour qui » en trois entrées sous le haut (Agences et syndics active les prix hors TVA) ; noms courts dans le formulaire, date de la frise reportée ; réparations en une étiquette étalée sur deux jours.

## Reprise du 21/12/2026 : habillage

La structure grise validée, habillée dans le style de la maquette. Le trousseau du haut redevient une image (plus de cases), il se balance au survol sans relancer sa chute.

**Directeur, 21/12/2026 : on corrige d'abord**, puis **on montre** au second passage.

Corrigé après son avis et le test visiteur (propriétaire bailleur pressé) :

- frise sur ordinateur : les étiquettes de couleur ont le même corps que l'étiquette transparente, plus de vide dessous ; les accès en une phrase ;
- formulaire en une colonne sur téléphone ;
- le vide à gauche du formulaire : « Où nous intervenons », les 19 communes (le visiteur cherchait la sienne) ;
- la phrase du haut ne répète plus « vidé, réparé, nettoyé » ;
- violet : petit texte en blanc pour le contraste ; carrousel des cartes atteignable au clavier.

Laissé : la date à l'américaine sur les captures vient du navigateur de capture (champ date natif). Question pour Raphael : « Pour qui » reste-t-il aussi discret ?

## Reprise du 21/12/2026 : zone desservie et coordonnées

Les coordonnées (téléphone, WhatsApp, e-mail, horaires, communes) se lisent dans `src/data/site.json` par `site.ts`. La liste des 19 communes devient la carte `ZoneMap` : communes en encre, commune trouvée en violet, champ « Votre commune ou code postal », « Et aussi » pour les voisines. Visible aussi sur téléphone, après les coordonnées.

**Directeur, 21/12/2026 : on montre.** Corrigé à la suite : réponses du champ moins grasses, heures en gras dans « Du lundi au vendredi, 8 h à 18 h », plus d'air entre la carte et le texte. Noms de commune sur la carte retirés (illisibles en 1440, superposés en 390).

Visiteur (propriétaire à Schaerbeek) : « Oui, nous venons à Schaerbeek », c'est exactement la réponse qu'il voulait.

Laissé : « Rhode-Saint-Genèse » peut se couper au trait d'union et la réponse pour 1930 répète Zaventem au-dessus de « Et aussi » : les deux viennent du composant de la base, qu'on ne modifie pas pour un client. Question pour Raphael : la carte en encre pleine te va ?

## Correction du 21/12/2026 : zone sans carte

Raphael : Trousso intervient dans les 19 communes, donc ni carte ni champ « votre commune ? » (ils répondraient toujours oui). À la place, une ligne forte « Partout à Bruxelles, dans les 19 communes », puis « et autour : » avec les voisines lues dans `site.json`. `communes` garde les 19 communes pour le référencement et les pages locales.

**Directeur, 21/12/2026 : on montre**, après une retouche : sur ordinateur, la ligne descend en bas de la colonne, face au bouton, pour que le vide devienne une respiration entre les coordonnées et la zone. Question pour Raphael : ce placement lui va-t-il ?

## Retours de Raphael du 21/12/2026 : options, formulaire, liens

- Options (PEB, contrôle électrique, serrure) retirées de l'offre, du formulaire et de la page grise.
- Formulaire : champ « Votre nom » (le message de merci reprend le prénom) ; la date « Visite ou acte » reste vide jusqu'au choix du visiteur (dans le formulaire ou la frise) ; sélecteur de date Trousso (`Calendrier.astro`) pour le formulaire et la frise : jours passés grisés, aujourd'hui entouré, flèches, Page précédente/suivante, Début/Fin, Échap, boutons de 44 px ; « conditions générales » en violet souligné, encre au survol.
- Bloc contact resserré : message et photos côte à côte sur ordinateur, zone rapprochée des coordonnées.
- Planning : les cartes de couleur ont une seule hauteur, celle de la plus remplie, et non plus celle du porte-clés.
- Liens : e-mail en `mailto:`, téléphone en `tel:` et WhatsApp en `wa.me` (bloc contact et menu flottant) ; survol sur tous les liens (pied, menu mobile, logo) ; focus blanc sur les fonds sombres (frise, pied).

**Directeur, 21/12/2026 : on montre**, après retouches (même hauteur pour les cartes du planning, zone en corps de titre, survol du pied plus visible). Non suivi : poser la zone en bas de colonne, c'est la version que Raphael a jugée trop vide. Question pour Raphael : le vide restant sous la zone en 1440 (environ 200 px) le gêne-t-il ?

## Retours de Raphael du 21/12/2026 : commune, photos, planning, colonne du contact

- Commune : suggestions pendant la frappe (nom français ou néerlandais, sans accents, ou code postal) parmi les 19 communes et les voisines de `site.json`, choix écrit « 1050 Ixelles ». Combobox au clavier (flèches, Entrée, Échap) et au doigt, même panneau que le sélecteur de date. Commune hors liste permise, avec la note « Hors de notre zone habituelle : nous vous rappelons. »
- Photos : message puis photos en pleine largeur ; zone de dépôt (icône, « Ajoutez des photos du logement », « 8 photos au plus, 10 Mo chacune ») ; ensuite miniatures avec croix ronde et case « En ajouter ». Doublons ignorés, fichier non image ou trop lourd refusé avec un message visible. Références Mobbin : Midjourney (zone), Booking (croix ronde), Figma (ligne des limites).
- Planning : chaque carte à la hauteur de son contenu, collée sous la ligne des dates ; l'étiquette « Logement N° 27 » ne fixe plus la hauteur de la rangée. Le trou des étiquettes passe dans le coin en haut à droite pour que le titre monte.
- Contact en 1440 : colonne de gauche répartie sur la hauteur du formulaire (titre en haut, zone en bas face au bouton) ; « Partout à Bruxelles » un cran plus petit.

**Directeur, 21/12/2026 : on montre**, après retouches : phrase « Glissez-les ici… » retirée de la zone de dépôt, note hors zone raccourcie, trois miniatures par rangée sur téléphone, captures ajoutées (suggestion surlignée au clavier, commune choisie, date ouverte). Question pour Raphael : cartes du planning à hauteurs différentes (bas décalés) ou toutes à la hauteur de la plus remplie ?

## Retours de Raphael du 21/12/2026 : puces sur téléphone, pages légales

- Formulaire, téléphone : la rangée « À faire » tient sur une ligne qui défile (sans barre, accroche légère, fondu à droite, le focus clavier fait défiler). Les autres rangées de puces tenaient déjà sur une ligne. Rien ne change sur ordinateur.
- Pages légales (mentions, confidentialité, conditions générales) dans le style Trousso, une mise en page commune (`LegalLayout`) : en-tête et pied du site, bandeau lavande avec retour à l'accueil, titre et date, sommaire collant (article en cours surligné) sur ordinateur et replié en haut sur téléphone, titres numérotés avec ancre, colonne de lecture de 660 px. Mentions et confidentialité lisent `site.json` ; les conditions générales sont des textes de remplissage. Chaque passage inventé porte « Texte provisoire, à valider » en aperçu, chaque chiffre est un repère « durée à confirmer », et la construction de production refuse `<Provisoire>` et « [… à confirmer] ». Le bouton flottant n'apparaît pas sur ces pages (il cachait du texte).

**Directeur, 21/12/2026 : on montre**, après retouches : numéros sur une seule ligne, repères « à confirmer » en badge gris et non plus en violet (on les prenait pour des liens), bouton flottant retiré des pages de lecture, « Allemagne » au lieu de « Germany ». Question pour Raphael : un seul avertissement en haut des conditions générales suffirait-il, à la place d'un badge par article ?

## Demande de Raphael du 21/12/2026 : « Dans le bon ordre » à repenser, structures en gris

Deux structures sur `/structure-ordre`, avec les vrais textes et la date qui recalcule (`planning.ts`) :

- A, l'agenda : texte à gauche, carte agenda à droite, avec la date de visite en tête et une ligne par moment (date et étape sur la même ligne), du jour 0 (clés) à la visite.
- B, la phrase et la barre : « Pour une visite le [date], vous nous confiez les clés le … », puis une barre dont chaque étape est aussi large que son nombre de jours.

**Directeur, 21/12/2026 : on montre ; il choisit A**, avec la phrase de B. Corrigé : la phrase « Vous nous confiez les clés le … » entre dans A (dans le vide de gauche sur ordinateur, sous le champ sur téléphone) ; période de deux jours sur une ligne ; « répare et repeint », « deux-chambres », clés remises « la veille des travaux ». Pour l'habillage : éviter l'air de tableau, la couleur et l'étiquette de chaque service portent les lignes.

Visiteur (agente immobilière, téléphone) : préfère A sur téléphone (« se lit comme un agenda »), B sur ordinateur (la barre montre l'ordre et la durée). Il lui manque le prix et la taille dans la section.

## « Dans le bon ordre » refait (21/12/2026)

Raphael laisse le choix de la structure. Retenue : A, l'agenda, avec la phrase de B, parce que la date et l'étape sont sur la même ligne, que le téléphone garde la même forme et que le champ de date est en tête de ce qu'il calcule. Habillage : chaque moment est une étiquette de la couleur de son service, coins coupés côté trou, trou percé où passe le fil lavande qui les enfile ; la hauteur suit le nombre de jours (« 2 jours ») et la taille choisie dans l'offre ; sur téléphone la date entre dans l'étiquette. Le site ne dit plus rien de la remise des clés : le jour 0 est « Accès au logement ».

**Directeur, 1er passage : on corrige d'abord** (on lisait une liste de barres, pas des étiquettes enfilées ; la durée ne se voyait pas ; note mal placée sur téléphone ; « rien à coordonner » dit deux fois). Corrigé. **2e passage : on montre.** Reste : l'œillet peut encore se lire comme une icône au premier coup d'œil.

## Page /services, couche 2 : structure (21/12/2026)

Avant : la page du gabarit de départ (liste à filets, carte orange, encadré « problème de plomberie »), hors du design Trousso.

Deux structures grises : A, une fiche par service ; B, une liste à cocher avec un panneau « Votre demande » collant.

- Revue visiteur (agente immobilière sur téléphone) : préfère B pour le total immédiat ; A trop longue, cinq boutons de devis, veut un exemple de rapport et la durée totale.
- Directeur, premier passage : « on corrige d'abord ». A plutôt que B, mais le haut recopiait l'offre de l'accueil (taille, quatre étiquettes, prix) et les quatre services avaient le même gabarit photo et liste en alternance ; « Étape 1 sur 4 » contredisait « chacun se commande seul » ; le choix de taille disparaissait.
- Corrigé : haut en texte avec un sommaire, sans prix ; fiches compactes (étiquette étroite, compris, encadré prix avec ce qui fait varier le prix et ce qui n'est pas compris) ; plus d'« Étape » ; barre de taille collante jusqu'à la formule ; durée totale et lien vers l'exemple de rapport dans la formule ; un seul bouton de devis par endroit.
- Directeur, second passage : « on montre ». Pour l'habillage : le haut n'a pas encore d'objet, les fiches doivent être portées par l'étiquette et la couleur de chaque service, sinon elles virent à la ligne de tableau.
- Laissé : la formule coûte la somme des quatre services, sans remise. C'est au client d'en décider.

Réponse de Raphael (22/12/2026) : « structure b »

## Page /services, couche 4 : habillage (22/12/2026)

Structure B habillée dans le style de l'accueil, sur la vraie adresse `/services` (les pages de structure grises sont retirées). Haut lavande avec le choix « Votre logement » et quatre étiquettes penchées qui servent de sommaire ; chaque service est une étiquette horizontale de sa couleur (trou et numéro dans la bande, carton blanc, photo, prix avec bouton « Ajouter / Ajouté », ce qui est compris) ; panneau encre « Votre demande » collant sur ordinateur (pastilles des services choisis, total, jours, bouton qui ouvre le formulaire de l'accueil déjà rempli) ; questions ; bloc de fin avec devis et téléphone.

- Revue visiteur (bailleur, 58 ans, téléphone) : « je continue, mais je ne réserve pas ». Ne comprenait pas pourquoi tout était déjà ajouté ; « Ce qui est compris » trop discret (sa question n°1) ; petit texte du panneau pâle ; « à rebours » obscur ; la barre du bas gêne ; cherche qui est derrière, des avis, une assurance.
- Directeur, premier passage : « on corrige d'abord ». Tout ajouté d'office ; taille du logement à l'écran 5 sur téléphone ; barre fixe en bas (refusée par Raphael) qui cachait les titres ; panneau trop étroit ; plus de moyen de demander le devis en bas de page.
- Corrigé : rien d'ajouté à l'arrivée ; taille dans le haut ; barre retirée ; panneau à 400 px ; compris affiché d'office ; bloc de fin ; petits textes du panneau plus grands ; « placés avant votre date de visite ».
- Grille de prix du 21/12 annulée par Raphael : la page affiche les prix de départ actuels de la maquette, la formule est la somme des quatre services.
- Laissé : les photos des services sont celles de l'accueil (même offre) ; avis, assurance et identité attendent des informations réelles du client.
- Directeur, second passage : « on montre ». Le bouton rond cachait du texte dans les étiquettes sur téléphone : retiré, comme sur les pages légales (le menu, le panneau et le bloc de fin gardent le devis). Laissé pour Raphael : sur téléphone le total n'apparaît qu'après les quatre services.

## Page /services refaite (22/12/2026)

Raphael n'aime pas la version du 22/12 (1a79cbe) et valide une page courte qui oriente : une phrase, les quatre métiers en sommaire avec lien vers leur page, deux ou trois situations concrètes, pas de montant, pas de panier, une couleur par métier en simple repère.

Deux structures grises : A, titre à gauche et les quatre métiers en liste à droite, puis les trois situations côte à côte ; B, les quatre métiers en rangée sous le titre, puis « Qu'est-ce qu'il vous faut ? » avec un cas à la fois (choix à gauche, détail et photo à droite).

- Directeur, premier passage : A. Les situations en disaient trop (pastilles et note en concurrence), le titre répétait le sommaire, vide sous les questions, liens de devis pas alignés, téléphone simplement empilé.
- Choix : A, parce que les trois cas se lisent d'un coup d'œil et que le visiteur se reconnaît sans rien cliquer ; dans B, deux cas sur trois restent cachés derrière un choix. Du B, on garde le sommaire en rangée, qui laisse la photo à côté du titre.
- Habillage : fond blanc en haut avec une photo, sommaire à filet de couleur et numéro, situations sur panneau pâle avec étapes numérotées dans la couleur du métier et un lien « Demander un devis pour ce cas » qui préremplit le formulaire de l'accueil ; questions avec le bloc « Dites-nous ce qu'il y a à faire ». Sur téléphone, les cas défilent de côté.
- Directeur, second passage : « on montre ». Corrigé : questions dans la grille, ordre téléphone (questions puis demande), bouton du menu trop près du bord (corrigé aussi sur l'accueil). Laissé pour Raphael : « Petites réparations et peinture » n'a pas encore de page, donc pas de lien.
- Revue visiteur (héritière, téléphone) : « je continue », « Vous héritez d'un logement » lui parle. N'a pas vu tout de suite que les cas défilent ; voulait une idée de prix, un délai, Ixelles confirmé, des avis, un nom ; le numéro de téléphone factice se voit.

## Page /services, troisième version : structure grise (22/12/2026)

Les deux versions précédentes sont refusées (1a79cbe : « actuellement je déteste » ; 26dcbe0 : « le design est toujours horrible. On perd tout notre potentiel qu'on avait avant »). Cette fois la page se déduit de l'accueil : le trousseau et l'étiquette reviennent avec un rôle. Références ouvertes pour la structure : proviso-domaines, kinship-services, aldmere-services, arcline-services.

Deux structures grises, `/structure-services-a` et `/structure-services-b` :

- A, votre cas d'abord : dans le haut, le visiteur choisit son cas (fin de bail, succession, vente ou location, je ne sais pas encore). Le trousseau ne garde que les étiquettes utiles, à côté de ce qui est fait, dans l'ordre, avec un devis prérempli. Puis une étiquette couchée par service : ce qui est compris, ce qui ne l'est pas, ce qui fait varier le prix, puis le prix. Les questions, le panneau de contact de l'accueil.
- B, les quatre étiquettes d'abord : l'éventail de l'accueil sert de sommaire, puis un chapitre par service (grande étiquette penchée en alternance), puis les trois cas en colonnes.

**Directeur, premier passage : on corrige d'abord**, avec A. B recopiait l'éventail comme simple sommaire, alternait avec de grands vides et reprenait tels quels les cas de la version refusée. Dans A : étiquettes et texte qui se chevauchaient dans le haut, rangées en trois colonnes égales qui faisaient tableau, cas oublié plus bas, choix coupés sur téléphone, colonne vide à côté des questions.

Corrigé : le trousseau prend sa largeur et le texte passe dessous quand la place manque ; chaque service est une étiquette entière (bout de couleur avec trou et numéro, grande fenêtre photo, carton blanc, bande pâle avec le prix en dernier) ; les étiquettes du cas choisi portent « Dans votre cas » ; les quatre choix visibles sur téléphone ; questions sur deux colonnes sous leur titre. Les quatre cas sont capturés au clic.

**Directeur, second passage : on montre.** Retouches faites : la pastille « Dans votre cas » reste à côté du titre, les noms ne débordent plus des petites étiquettes grises.

Laissé :

- en 1280 et moins, le haut n'a pas la même hauteur d'un cas à l'autre : à régler avant la couche animations pour que rien ne saute au clic ;
- la section des services est la plus longue (399 mots sur 591) : c'est ce que le visiteur vient chercher, rien n'est coupé ;
- la place du prix est un cadre vide : la présentation des prix est en refonte, aucun montant n'est inventé.

**Raphael, 22/12/2026 :** « Prends la version que tu préfère les 2 sont ok pour moi ». Retenue : A, votre cas d'abord.

## Page /services, troisième version : habillage (22/12/2026)

Le haut reprend le panneau lavande et le trousseau de l'accueil : le visiteur choisit son cas, le trousseau ne garde que les étiquettes utiles (avec « ? » quand il ne sait pas), la carte blanche dit ce qui est fait, dans l'ordre, avec un devis prérempli. Chaque service est une rangée pâle avec son étiquette penchée (photo, numéro, couleur), ce qui est compris, une carte blanche pour ce qui ne l'est pas, ce qui fait varier le prix et le prix existant. Les services du cas choisi portent « Pour votre fin de bail ». Questions et panneau de contact de l'accueil. Les pages grises sont retirées.

- Revue visiteur (succession, téléphone) : continue mais ne demande pas encore de devis. Gênée que « fin de bail » soit choisi d'office ; « pour un studio » ne lui dit rien pour 80 m² ; voulait des preuves, des avis, Etterbeek confirmé, une durée ; le numéro factice se voit.
- Directeur : « on montre », avec retouches. Corrigé : sur téléphone le trousseau passe au-dessus des choix, la carte du cas suit directement le choix et ne garde plus le vide des autres cas ; la carte « Je ne sais pas » dit ce qui aide à répondre vite (photos, jardin, commune et étage, date) ; les quatre étiquettes s'écartent assez pour que « Réparations » se lise ; la pastille du numéro n'est plus coupée sur téléphone ; captures refaites du haut, après les apparitions.

Laissé :

- les quatre rangées ont la même forme : affaire de goût, pour Raphael ;
- le bouton d'appel flottant passe sur le texte en défilant, comme sur l'accueil ;
- « pour un studio », durée, avis, communes : à voir avec la cliente, comme les prix en refonte.

**Raphael, 22/12/2026 :** « Oui tu peux générer une image sans soucis ». Treizième image générée pour la rangée Réparations (joint silicone d'une baignoire, réglage `naturel`) ; l'accueil garde la sienne.

## Page /services : reprise après le retour de Raphael (22/12/2026)

**Raphael :** « c'est vraiment pas mal ce qui a été fait ». Puis : « je n'aime pas ce gros bloc blanc » ; « La hiérarchie/layout des cartes devrait être mieux défini » ; « les prix peuvent rester mais ne pas être trop discret non plus ». Validés avec lui : badge « Pour votre fin de bail » répété, « pour un studio » sur Extérieurs, Réparations sans lien, « ? » qui ressemblaient à des images manquantes, numéro coupé près de la FAQ, bouton flottant sur les choix, texte des fiches avant l'étiquette.

Fait :

- Haut : la réponse au cas se pose sur le lavande, sans carte ; le trousseau grandit et reste la pièce maîtresse. « Je ne sais pas » montre les quatre étiquettes avec leur photo.
- Fiches : titre (souligné et lié quand la page existe), promesse, compris, conditions en gris, puis un pied sous filet : « À partir de », le prix en grand, son unité (« pour un petit jardin de ville » pour Extérieurs), et le même bouton « Devis pour ce service » prérempli sur les quatre. Le badge part : le choix du haut suffit.
- Numéro insécable, bouton flottant caché tant que les choix sont à l'écran, étiquettes des fiches chargées avec le texte.

- Directeur : « on montre ». Corrigé : en 1280 et 1440, avec quatre étiquettes, le trousseau passait sur le texte (texte limité en largeur, trousseau décalé) ; le titre ne montrait pas qu'il se clique. Vérifié au film : le reste apparaît en fondu, comme sur l'accueil.
- Revue visiteur (fils qui vend l'appartement de sa mère, téléphone) : « je continue ». Rassuré par « Papiers, photos, bijoux et clés mis de côté » ; gêné par « Votre locataire s'en va » choisi d'office, par le prix d'un studio pour un deux-chambres, et cherche délai, Evere, avis.

Laissé : une bande lavande sous les boutons en fin de bail sur ordinateur (le haut garde la hauteur du cas le plus long pour que rien ne saute au clic) ; sur téléphone, les quatre fiches ont le même rythme (question à Raphael) ; prix par taille, délai, avis et communes : avec la cliente.

## Page /services : haut allégé, anneau, lignes (22/12/2026)

**Raphael :** « Je trouve que c'est très chargé en informations surtout la partie dans la héro section de la page de services… » ; « La boucle est trop grande aussi » ; « Retire la divider line sur les pages de services ».

Fait :

- Haut : restent la zone, le titre, les quatre choix, le trousseau qui change, les étapes du cas et un seul bouton. Partis : la phrase d'intro, le titre, la phrase et la note de chaque situation, la liste « Ce qui nous aide », le bouton téléphone (il reste dans le bouton flottant et le panneau d'appel).
- Anneau : les étiquettes grandissent autour de leur trou (×1,55) et le trousseau entier rétrécit : l'anneau est plus petit, les étiquettes gardent leur taille.
- Lignes retirées : sur /services, le filet au-dessus du prix et le soulignement permanent des titres de fiche (souligné au survol seulement) ; sur /services/*, le trait sous l'en-tête, les traits de « Autres services » et de la FAQ.

- Directeur : « on montre ». Suivi : anneau réduit d'un cran de plus, soulignement des titres retiré parce qu'il se lisait comme un filet. Signalé : les pages /services/* sont encore celles du site de départ.
- Revue visiteur (propriétaire à Ixelles, locataire qui part, téléphone) : « je continue », comprend tout de suite son cas et prendrait le devis fin de bail. Cherche un prix pour un deux-pièces ou pour son cas entier, un délai, des avis, ce qui se passe après le devis, et si le travail suffit pour la caution.

Laissé : le bouton d'appel flottant passe sur le texte pendant le défilement, comme sur l'accueil ; prix par taille, délai, avis : avec la cliente.

## Page /services : prix, Petits travaux, téléphone, délais (22/12/2026)

**Raphael :** prix d'entrée avec leur unité, provisoires, dans un seul fichier ; prix finaux, jamais « TVAC » ni « HTVA », le même pour un particulier et un professionnel ; « Petites réparations et peinture » devient « Petits travaux » et « murs repeints » devient « retouches de peinture » ; téléphone 0456 97 28 48 ; « sous 48 h » retiré tant qu'il n'est pas confirmé ; sans changer la mise en page.

Fait :

- Prix dans `src/data/tarifs.ts` : Vidage 190 € jusqu'à 3 m³ puis 45 € par m³ ; Petits travaux 130 € pour 2 heures (65 € de l'heure, petit matériel compris) ; Nettoyage environ 7 € par m², 190 € minimum ; Extérieurs 150 € jusqu'à 50 m², 320 € de 50 à 200 m², au-delà sur devis. Une ligne sous les fiches : « Prix finaux, TVA non applicable. Le prix exact est fixé dans le devis, sur photos. » Les anciens montants de `site.json` sont vidés pour que les pages /services/* ne les montrent plus.
- Petits travaux partout : fiches, situations, accueil, ordre des étapes, textes des pages, conditions générales. Les libellés des étiquettes rétrécissent un peu pour que « Petits travaux » tienne sur une ligne sans passer sous l'étiquette voisine.
- Téléphone réel dans `site.json`. WhatsApp reste le faux numéro.
- « sous 48 h » retiré du haut de l'accueil, du contact, du message de remerciement et de /services. « Devis gratuit, écrit » reste. Gardés : les 48 heures des conditions générales et « Signalez-le dans les 48 h » du rapport photo (délai demandé au client, pas une promesse).

- Directeur : « on montre ». Corrigé : « Petits travaux » touchait encore l'étiquette violette en haut de l'accueil ; « Déchets verts évacués » répété sous le prix d'Extérieurs.

À faire au prochain tour, pas dans celui-ci : l'accueil doit suivre la même logique de prix (prix d'entrée avec unité, prix finaux) ; ses montants (dès 850, 590, 420, 320 €) contredisent ceux de /services en attendant. Le bouton professionnel (prix ÷ 1,21) disparaîtra : même prix pour tous.

Laissé : WhatsApp encore faux à côté du vrai numéro ; « Signalez-le dans les 48 h » (question à Raphael).

## Page d'un service : structure en gris (22/12/2026)

**Raphael :** « Ensuite on pourra passer à la page de détails de services qui sera une template réutilisable pour les autres services du site ».

Deux structures sur l'exemple du vidage (`/structure-service-a`, `/structure-service-b`) :

- A, l'étiquette du service : haut lavande avec l'étiquette seule en grand (nom, photo, prix d'entrée) ; ce qui est fait ; le prix avec son bouton ; le fil des quatre étapes qui aboutit au rapport photo ; les trois autres étiquettes ; questions ; panneau d'appel.
- B, le dossier : haut court avec grande photo ; texte à gauche, étiquette devenue fiche de prix à droite ; autres services en pastilles ; panneau d'appel.

- Directeur : « on corrige d'abord », il prend A. Corrigé : barre fixe en bas et fiche collante retirées de B (refusées deux fois) ; fil d'Ariane et bouton de devis sous le prix ajoutés à A ; étapes et rapport photo réunis en une seule section ; haut de A allégé (une phrase, un bouton) ; 190 € plus répété dans le tableau ; vides entre sections réduits ; dans B sur téléphone, la fiche de prix arrive après « Ce qui est fait ».

**Raphael :** « OK, j'ai une préférence pour la structure B. »

## Page d'un service : habillage (22/12/2026)

Un gabarit pour les quatre services (`src/views/ServiceView.astro`), textes dans `src/content/services/fr/` (étapes et questions par service), prix dans `src/data/tarifs.ts`, ce qui est compris dans `src/sections/services/contenu.ts`.

- Haut lavande : fil d'Ariane, titre, promesse, un bouton, grande photo.
- Gauche : ce qui est compris (coches dans la couleur du service), puis les étapes en étiquettes papier de l'agenda de l'accueil, la dernière (rapport photo) dans la couleur du service. Droite : l'étiquette du service (autre photo que le haut) et la fiche de prix avec son bouton.
- Questions du service, « Souvent demandé en même temps » avec les trois autres étiquettes, panneau d'appel, pied.

- Directeur, premier passage : « on corrige d'abord ». Corrigé : frise d'étapes générique remplacée par les étiquettes, colonnes rééquilibrées, « Voir le service » sous les étiquettes, bouton d'appel caché près des boutons de devis. Second passage : « on montre ».
- Revue visiteur (fils qui vide l'appartement de sa mère, Forest, téléphone) : « je continue », rassuré par le prix affiché, « sans que vous soyez là » et les papiers remis contre reçu. Il cherche un ordre de prix pour un deux-chambres, des avis, une garantie, le délai, et si Forest est couverte.

Laissé : un reste de blanc sous les étapes pendant que la fiche de prix continue à droite ; le bouton d'appel passe encore sur du texte pendant le défilement, comme ailleurs. À valider avec la cliente : les étapes et les questions de chaque service.

**Raphael :** « Il faudrait ajouter 1-2 sections pour avoir un texte assez long pour le contenu seo. Sinon c'est très bien. »

Fait : deux blocs de texte par service (`textes` dans `src/content/services/fr/`), sur fond pâle entre le dossier et les questions, titre à gauche, paragraphes à droite ; la dernière ligne donne la zone (communes lues dans `site.json`). Aucun prix dans ces textes : ils restent dans `tarifs.ts`. Textes à valider avec la cliente.

**Raphael :** « Maintenant essaie de connecter les différentes page sur les différents lien existant (exemple on parle des services sur la landing page mais aucun lien pour voir les détails, c'est un exemple il y a sûrement d'autres choses à faire) »

Fait : les cartes de l'offre sur l'accueil pointaient vers des adresses inexistantes (liens masqués) ; elles mènent aux pages de service, « La formule en détail » à /services. Les adresses viennent d'un seul endroit (`accueil/services.ts`). Les trois situations sous le haut de l'accueil ouvrent /services avec le bon cas déjà choisi (`?cas=`), flèche vers la droite. Chaque ligne de /services a un lien visible vers sa page. Le pied liste les services sur toutes les pages. « Services » reste marqué dans le menu sur une page de service. Aucun lien mort sur les 9 pages.

**Raphael :** « Sur mobile quand on arrive sur la landing page le trousseau de clé a une certaine position puis quelques secondes après il change… » ; « on aurait pu juste les intégrer directement avec le titre du service au lieu de faire "[nom_du_service] en détails" » ; « cleanup les liens dans le menu pour n'avoir que ce qui est essentiel pour un client » ; « Les faq devraient être élargi et adapté en fonction du service » ; téléphone +3228861553.

Fait :

- Trousseau : la police arrive après l'affichage et allonge l'intro et la ligne de réassurance d'une ligne sur téléphone : le trousseau descendait de 26 px une fois tombé. Il attend maintenant la police (et les images) avant de tomber, au plus 3 s.
- Le titre de chaque service est le lien, avec une flèche (`.titre-lien`) ; sur l'accueil toute la carte répond au clic (`.carte-lien`). Les liens « … en détail » sont retirés.
- Menu : Services, Tarifs, Questions, le numéro, Demander un devis. « Questions » mène aux questions de la page où l'on est. Le menu tient en entier jusqu'à 1040 px.
- FAQ des pages de service : huit questions chacune, tirées des conditions générales, titre « [service] : vos questions ».
- Téléphone : 02 886 15 53 (remplace 0456 97 28 48).

**Raphael :** « J'aimerai qu'on passe maintenant au design de la page de blog + le détails d'une page de blog » ; le trousseau bouge encore sur « / » ; WhatsApp « plus épuré et subtile ».

Fait avant le blog :

- Trousseau : la vraie cause était Safari (WebKit), qui retient les animations à délai jusqu'à la fin du chargement ; le haut attendait aussi une classe posée au chargement. Le texte et les boutons s'affichent tout de suite, le trousseau apparaît en fondu à sa place, sans chute. Vérifié dans une vidéo WebKit.
- WhatsApp : une ligne calme, logo vert, « Écrire sur WhatsApp », « même numéro » en gris.

Structures grises Conseils et article (directeur) : corriger d'abord. Fiche du service collante dans l'article A (refusée deux fois) : plus collante, et B recommandé pour l'article. Liste B : articles en double (à la une puis dans les situations, un article dans deux situations) : chaque article une seule fois, plus d'article à la une. Colonne vide à gauche des situations : un bloc pâle avec une phrase par situation. Fin de l'article B alignée sur le texte. Trait sous l'en-tête retiré. Restent pour Raphael : les filtres et le trousseau réduit de la liste A, le sommaire de l'article B.

**Raphael :** structure A pour la liste, B pour l'article.

Habillage (directeur : on montre ; visiteur : une fille qui vide l'appartement de sa mère). Corrigé avant de montrer : les étiquettes de service de la liste, pâles, ressemblaient aux badges de n'importe quel blog : elles sont pleines, à la couleur du service, avec l'œillet, comme l'agenda de l'accueil (texte blanc sur le violet seulement, pour le contraste). Les listes numérotées des articles ont des chiffres dans des ronds à la couleur du service. « À partir de 190 € minimum » devient « à partir de 190 € ». Les temps de lecture des cartes sont alignés. Visiteur : rassurée par le titre, le sommaire et le ton ; voudrait un nom, la commune, des délais, et une idée du prix pour un appartement entier. Restent ouverts : l'étiquette violette se détache moins sur le lavande que l'orange.

**Raphael :** « Enlève les filtres de recherches » ; le blog s'appelle « Blog » (adresse /blog), dans le pied de page ; sur un article, « fais un cta en sticky sur le côté au lieu de l'avoir en dessous » ; le haut (badge, titre, chapeau) « fait très vide ».

Fait : filtres retirés. Article : le haut reprend la construction d'une page de service, avec la grande photo à droite et l'étiquette du service pendue à son coin (lien vers le service). L'encart sous le texte devient une carte collante à droite de la lecture ; sur téléphone elle reste après le texte. Directeur : on montre ; corrigé sa remarque sur la photo de la petite étiquette, qui doublait la couverture de « Cave et grenier » (elle prend la grande photo du service). Visiteur : rassurée par le titre et le ton ; voudrait voir Ixelles, un délai, des avis et ce que représentent 3 m³ pour un appartement.

**Raphael :** « Pourrais tu changer le design du footer parce qu'il est principalement vide ».

Fait : quatre colonnes (marque, phrase et horaires ; services avec leur œillet de couleur ; les communes desservies ; devis, questions, blog), puis © et BCE avec les liens légaux, sans filet. Toujours sans téléphone, WhatsApp ni e-mail (décision du 21/12). Directeur : on montre ; corrigé les noms de communes coupés en fin de ligne et les points de séparation qui finissaient les lignes. Question ouverte : la liste des 19 communes, utile au référencement local, fait un bloc dense.

**Raphael :** vide sous « Comment ça se passe » sur la page d'un service ; « sur la page de services les tags ne sont pas tous dans la boucle » ; retirer « Où nous intervenons » du pied.

Fait : étapes du service une par ligne et étiquette de la fiche un peu plus petite : le vide sous les étapes passe de 220 à 265 px à moins de 45 px en 1440. Trousseau de /services : les étiquettes agrandies étaient écartées au point que leur petit anneau pendait à côté du grand ; elles restent près du milieu et s'ouvrent par l'angle, dans les trois cas, ordinateur et téléphone. Pied : colonne des communes retirée, trois colonnes.

**Raphael :** « mets en avant "Une vente ou une location" plus que le reste ».

Fait : sur /services, ce cas passe en premier et s'ouvre à l'arrivée (les quatre étiquettes, ses quatre étapes et la formule Logement prêt). Les liens `?cas=` de l'accueil ouvrent toujours le bon cas.

**Raphael :** retirer le sélecteur Studio / 2 chambres / Maison et les totaux par taille ; chaque service avec son prix d'entrée et son unité ; Logement prêt « 5 % de remise dès trois services » ; un seul exemple chiffré (2 chambres à Ixelles), calculé depuis le fichier de prix ; la ligne « Prix finaux, TVA non applicable… » ; retirer « et assurés » ; lien de confidentialité des conditions générales.

Fait : section des prix de l'accueil refaite (panneau encre : remise à gauche, exemple marqué « Exemple » à droite ; cartes avec le montant en grand et l'unité en petit). Les montants de l'exemple (595, 490, 195, total 1 280 €, 1 216 € avec la remise) se calculent dans `tarifs.ts`. Le formulaire n'affiche plus de total : il dit « 5 % de remise » dès trois services cochés. L'agenda garde des durées fixes, « indicatives pour un appartement deux chambres ». Conditions générales : le lien affichait l'adresse de remplacement du site, il affiche maintenant /confidentialite.

**Raphael :** « ok vas y » pour la section des clés et des affaires.

Structures grises (directeur, premier passage : on corrige d'abord). B disait tout deux fois (trois paragraphes, puis le même contenu dans le reçu), avait la même coupe que le rapport photo juste au-dessus, et sur téléphone le reçu arrivait après un mur de texte ; A, des cartes à pastille, allure générique. Corrigé : B met le reçu à gauche, garde à droite le titre, une phrase et « Qui vient » ; sur téléphone le reçu suit le titre. L'étiquette « Logement N° 27 » de l'agenda porte les clés reçues, chaque objet mis de côté a sa petite étiquette nouée. A devient la version sans image : titre et trois colonnes de texte.

Directeur, deuxième passage : on montre. Reste pour l'habillage : objets posés librement avec leur étiquette nouée (pas une rangée de cases), vide de la colonne de droite en 1440 à rendre voulu, photos d'objets marquées « Exemple ».

**Raphael :** « A ».

Habillage (directeur : on montre, avec une retouche ; visiteur : fille qui vend l'appartement de son père à Ixelles, depuis Namur). Corrigé avant de montrer : les étiquettes blanches à petit rond gris se lisaient comme des boutons à cocher ; elles sont inclinées, plus grandes, l'œillet percé. Visiteur : « Vos clés et vos affaires » lui parle (les papiers et photos de son père) ; elle demande un devis. Gênée par « [mode de retour à confirmer] » (repère de maquette, à remplir avec le client) ; cherche toujours avis, nom, assurance, délais. Directeur : la section est la plus calme de la page ; le titre « entre de bonnes mains » est une formule courante ; trois masses lavande se suivent (ce panneau, la question ouverte, le contact).

**Raphael :** « Dans le bon ordre » : le jardin peut ramener de la saleté à l'intérieur, plusieurs prestataires peuvent travailler le même jour (vidage + jardin), « je n'aime pas du tout cette section elle devrait être complètement revu (autre sujet, contenu, design c'est toi qui choisit) » ; le bloc Logement prêt « devrait être changé pour le layout et design ».

Logement prêt, habillé directement : après les quatre cartes, panneau lavande, remise à gauche, l'exemple porté par les étiquettes de couleur des services avec leur montant, 1 280 € barré puis 1 216 € en grand. Directeur : on montre ; corrigé le trou entre les lignes et le total, et l'œillet blanc qui se lisait comme une case à cocher (percé jusqu'au lavande).

Remplacement de la section, deux structures grises : A « Prêt pour votre date » (plusieurs équipes le même jour, nettoyage en dernier, exemple en trois jours, champ date) ; B « Un prix écrit à partir de quelques photos » (quoi envoyer, quoi recevoir). Directeur : on montre les deux, recommande A ; à l'habillage, A ne doit pas devenir une rangée de cases Jour 1 / 2 / 3 ni une troisième rangée d'étiquettes d'affilée, ce qui doit se voir est « deux équipes le même jour, puis le nettoyage seul » ; sur téléphone, composer plutôt qu'empiler. Case « Ensuite » retirée (remplissage). Si B : l'alléger, il redit la remise et le formulaire.

**Raphael :** « Pour le A tu as juste repris ce que j'ai dit alors que c'était un exemple que 2 prestataire passe le même jour... »

A refaite sur une idée : « Donnez-nous une date, pas un planning ». L'ordre des équipes est le travail de Trousso et change d'un logement à l'autre ; le visiteur donne sa date (visite, acte, état des lieux, remise des clés) et lit « Tout est prêt la veille ». Dessous, trois engagements : date de fin écrite dans le devis, prévenu le jour même en cas d'empêchement, rien à surveiller (un message, puis le rapport). Engagements inventés, à valider avec le client. B inchangée.

**Raphael :** « Ok pour A tu es un génie ».

Habillage de la section de la date (directeur : on montre, avec deux retouches ; visiteur : agent immobilier à Etterbeek, visite d'acquéreurs dans trois semaines). Corrigé avant de montrer : la date calculée, noyée dans une phrase, devient le moment fort de l'étiquette (en grand) ; les trois engagements en colonnes refaisaient la mise en page de la section des clés, ils passent sous le texte à gauche, chacun avec un œillet ; « ? » rendu au libellé ; sur téléphone l'étiquette suit le titre ; rond du bouton qui s'écrasait quand la place manque (corrigé pour tous les boutons). Visiteur : c'est la section qui lui donne le plus envie, « la promesse de date est plus claire que chez les trois autres sites » ; il demande un devis ; cherche un délai minimum, des avis, qui sont les partenaires. Question ouverte : l'étiquette penchée sur ordinateur.

**Raphael :** « le calendrier est bugué » (capture : l'étiquette penchée, calendrier coupé). Cause : la découpe en coins de l'étiquette et le panneau coupaient le calendrier, qui penchait avec elle. Seul le papier est découpé et penché (pseudo-élément), le champ et le calendrier restent droits et peuvent dépasser du panneau. Vérifié en 390 et 1440 : ouverture complète, choix du 22 → « jeudi 21 janvier », date reportée dans le formulaire.

**Raphael :** « la carte est de travers mais le texte est droit. il faut soit que tout soit de travers ou tout soit droit. » Tout droit : le calendrier doit rester droit pour se lire, l'étiquette se redresse aussi.

**Raphael :** « C'est très bien. Par contre on a plus d'animation quand on land sur le site » La chute des étiquettes revient, en CSS seul (délai négatif, voir DESIGN.md). Un premier essai par script attendait les polices : dans WebKit lent, les étiquettes restaient cachées plusieurs secondes, abandonné. Vérifié : Chromium 390 et 1440, chute en cascade, bouton et anneau immobiles ; WebKit, étiquettes visibles à tout moment ; mouvement réduit, tout est fixe.

**Raphael :** « pareil pour le reste des pages "/services" et autre » Même arrivée partout, une seule règle dans accueil.css : texte du haut qui monte, photo ou anneau en fondu, chute des étiquettes sur /services. Vérifié dans Chromium sur /services, /services/vidage, /blog, un article et /mentions-legales ; mouvement réduit, tout fixe.

**Raphael :** « l'animation de "/" sur mobile est saccadé » Cause : la chute faisait varier l'angle des étiquettes, qui sert aussi à calculer leur ombre ; à chaque image, le navigateur recalculait styles et ombres sur le fil principal, déjà occupé par le chargement (images, scripts). La chute tourne maintenant l'étiquette par `transform`, animé par le processeur graphique même quand le fil principal est pris. Mesuré sur téléphone simulé (processeur ralenti 4 fois) : 9 images affichées pendant la chute avant, 23 à 34 après ; plus long arrêt 1 s avant, 0,2 à 0,4 s après. Poses de la chute inchangées.

**Raphael :** « il faudrait rallonger la faq dans la landing page » De 4 à 11 questions, toutes tirées des conditions générales (devis sur photos, engagement et validité, annulation, ce qu’il faut prévoir, rachat et déchets, réclamation, paiement). Pas de question sur l’assurance tant qu’elle n’est pas vérifiée ; rien sur les clés, la date ou les partenaires, déjà dits dans leurs sections.

**Raphael (corrections de l'accueil) :** prix au même format sur les quatre cartes, un seul format dans tarifs.ts, repère pour le m³ ; « Total » devant le montant payé ; clés sans boîte à clés ni texte provisoire ; raccourci « Agences et gestionnaires » vers /agences ; FAQ de l'état des lieux réécrite ; « devis écrit sous 24 h » partout ; plus de syndics comme clients. Fait, un commit par point. En plus : les quatre prix alignés à la même hauteur (ils ne l'étaient plus avec des lignes d'unité de longueurs différentes), pas de filet au-dessus du total. À valider avec le client : le repère « 3 m³, c'est à peu près un canapé, un lit double et une dizaine de cartons », et le délai de 24 h. Le lien /agences ne mène nulle part tant que la page n'est pas faite.

## /agences, structure en gris (23/12/2026)

Deux structures : A « le trousseau des biens » (chaque étiquette du trousseau est un bien d'exemple avec sa date de fin, formulaire de l'accueil sur la page) et B « la date de fin d'abord » (l'étiquette de la date remplie en haut, renvoi au formulaire de l'accueil). Directeur : on corrige d'abord. Dans la première A, déroulé, « ce qui change » et prix faisaient trois rangées de quatre à la suite, et le rapport photo arrivait loin de l'étape qui l'annonce. Corrigé : les deux structures prennent le milieu de B (« ce qui change » en 2 × 2, déroulé sur panneau encre avec le rapport photo en face), le repère du m³ ajouté aux prix. Laissé pour l'habillage : le bouton d'appel rond qui couvre du texte sur téléphone, « Un seul numéro » qui redit l'accroche, les quatre prix empilés sur téléphone.

## /agences, habillage (23/12/2026)

**Raphael :** « Choisis celui que tu préfères » : A, avec le milieu de B (avis du directeur). Directeur sur l'habillage : on montre. Corrigé avant de montrer : la remise de 5 % du formulaire semblait contredire « pas de remise au volume » (la phrase des prix explique maintenant que la remise Logement prêt vaut pour un même bien) ; les prix rentrés dans la colonne de la page ; la légende « Exemple » sous les étiquettes ; libellés Avant/Après et choix de pièce lisibles sur l'encre. Visiteur (gestionnaire locative, Etterbeek) : continue, enverrait un premier studio pour essayer ; voudrait un devis type complet, un ordre de grandeur du délai d'intervention, savoir qui est derrière, et ce que le rapport apporte au dossier (étape 4 réécrite). Laissé : « Un seul numéro » redit l'accroche, mais c'est la consigne de Raphael ; le bouton d'appel rond qui couvre du texte en passant sur téléphone, comme sur les autres pages ; les quatre cartes empilées de « Ce qui change » sur téléphone.

## Page 404, structures en gris (24/12/2026)

- Directeur : on montre, structure A. B écarté : « Vous cherchiez peut-être » fait gabarit et allonge la page pour dire ce que le trousseau dit déjà.
- À l'habillage : sur téléphone, le haut des étiquettes doit se voir dans le premier écran ; les trois petits liens respirent ou disparaissent ; les étiquettes doivent se lire comme des liens sans le survol.

## Page 404, habillage (24/12/2026)

- Raphael : structure A.
- Directeur : on montre. Retouches faites : « Extérieurs » n'est plus caché par l'étiquette de devant sur téléphone ; pas de bouton d'appel flottant sur cette page courte (il se posait sur le pied). Laissé : le prix de « Vidage », très penchée, reste petit sur ordinateur.
- Visiteur (Nadia, vide l'appartement de sa mère, ancien lien Google, téléphone) : ne savait pas qu'on peut toucher les étiquettes. L'accroche le dit maintenant : « touchez un service pour ouvrir sa page ». Le rond blanc des boutons orange lui a semblé un défaut : c'est le bouton du site, laissé tel quel.
- Panneau d'appel retiré : lavande comme le haut, il le collait et répétait le téléphone.

## Images de partage, structures en gris (25/12/2026)

- A : texte centré dans le carré de 630 px, étiquettes en éventail le long du bas. B : texte au centre, étiquettes sur les côtés.
- Directeur : on montre, A. B perd ses étiquettes au recadrage carré. À l'habillage de A : l'anneau et la clé reviennent (sinon des cartes à jouer), les étiquettes pendent et remontent vers le texte, les côtés portent ce qu'on peut perdre (clé, bords de l'éventail). En vignette, surtitre et logo ne se lisent plus : ils grossissent ou on les perd. Prix sur l'image : reste en cache longtemps chez WhatsApp et Facebook.
- Visiteur (gestionnaire locatif, lien reçu sur WhatsApp) : A, le titre suffit à ouvrir ; B fait brouillon. « Bruxelles » trop fin en vignette ; le « dès 190 € » de la page service donne envie.
