# Design : Trousso

Maquette validée par Raphael le 20/12/2026 (couches dans `REVUES.md`, visiteur et parcours dans `FONDATIONS.md`).

## L'idée

Le trousseau de clés. L'étiquette de porte-clés (carton blanc derrière une fenêtre, trou en haut, case à cocher) est l'objet de toute la page :

- haut : trois étiquettes pendues à l'anneau, une par service, qu'on coche ;
- prix : chaque service est une étiquette qui s'ouvre ;
- confiance : « Logement N° 27 » sur une étiquette transparente avec sa clé ;
- délai : la date limite écrite sur une étiquette ;
- formulaire : le trousseau des services choisis, avec leur prix.

Une nouvelle section reprend l'étiquette ou ne montre aucun objet. Jamais d'autre objet décoratif.

## Couleurs

| Rôle             | Valeur                               |
| ---------------- | ------------------------------------ |
| Panneaux         | lavande `#d9cffb`, pâle `#f5f2ff`    |
| Texte            | encre `#211838`, gris `#574d70`      |
| Bouton et vidage | orange `#ff7a2b`, texte encre dessus |
| Nettoyage        | violet `#7a5cf0`                     |
| Jardin           | vert `#35b36b`                       |
| Focus            | `#5b3fd6`                            |

Une couleur par service, partout (étiquette, chip du formulaire, trousseau). Le panneau du délai et le pied sont en encre.

## Forme et texte

- Police Paloma : 400 pour le texte, 500 pour les libellés, 800 pour les titres. Un seul titre géant, en haut.
- Coins 28 px pour les panneaux, 14 px pour les boutons. Le bouton orange porte le trou blanc de l'étiquette.
- Pas de tableau : prix en étiquettes, horaires en liste par jour.

## Photos

Réglage `naturel`. 35 mm, lumière du jour claire, quelqu'un au travail dans un logement bruxellois. Toutes les photos de la maquette sont générées : aucune n'est présentée comme l'équipe ou un chantier de Trousso. L'avant-après est marqué « Exemple de rapport » et attend de vraies photos.

## Mouvement

Une seule courbe (`--ease-out`).

- Arrivée : les étiquettes tombent sur l'anneau et se balancent (1,7 s), une fois leurs images prêtes ; puis la case vide « Jardin » s'entoure deux fois d'orange.
- Cocher une étiquette la fait balancer. Le N° 27 et la date limite balancent une fois en entrant.
- La poignée de l'avant-après fait un aller-retour une fois, sauf si on l'a touchée.
- Le reste apparaît simplement au défilement.
- Mouvement réduit : tout visible, rien ne bouge.

## Téléphone

Le formulaire passe avant les coordonnées. Pas de barre fixe : un bouton rond orange flottant, caché tant que le bouton du haut, le contact ou le pied sont visibles.
