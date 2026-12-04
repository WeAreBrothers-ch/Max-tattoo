# Maxime — tatoueur

Site de Maxime, tatoueur en Suisse romande. Pages statiques, sans framework ni étape de build : on dépose le dossier tel quel chez l'hébergeur.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : le nom « Brightend » qui sort du flou sur le fond animé, manifeste, quatre pièces portées, du carnet à la peau en quatre temps, le studio |
| `flashs.html` | Onglets « Disponibles » (chaque dessin en grand avec ses mesures, ordre tiré au sort) et « Déjà tatoués » (le dessin se retourne sur la peau), réserver (plus de saisons passées) |
| `tatouages.html` | Quatre dessins de Maxime, posés sans cadre sur la gravure ; on en choisit un et seul ce thème s'affiche : croquis et peau, films, autres pièces, visionneuse plein écran |
| `processus.html` | Le chemin d'un seul dessin : un cadre montre les quatre temps (carnet, encre, séance, après) et, pour chacun, des films, des croquis |
| `rendez-vous.html` | Écrire, le message déjà écrit sur une carte où l'on choisit les mots soulignés (prêt pour l'e-mail ou Instagram), déroulement, studio, soins, questions |
| `404.html` | Page introuvable (chemins depuis le dossier du site : `<base href="/Max-tattoo/">` pour GitHub Pages) |

## Direction

- **Fond** : brume et gravure rouge sang en WebGL (`js/fond*.js`), derrière toutes les pages. La gravure affleure en permanence dans la brume et s'avive sous la lumière : elle suit la souris ; sur téléphone, rien ne suit le doigt, une lanterne se promène seule lentement (`js/fond-pointeur.js`) et reprend son trajet d'une page à l'autre. Pas de rayons. Quand le menu s'ouvre, la gravure remonte pleinement. D'une page à l'autre, la brume continue son chemin au lieu de repartir du noir.
- **Flèche** : partout (liens, boutons, carrousels, visionneuse, pied de page), une flèche empennée gravée à l'encre (`assets/img/fleche-droite.webp`, `fleche-gauche.webp`, `fleche-haut.webp`, hampe un peu raccourcie pour rester lisible en petit). Le dessin sert de masque et prend la couleur du texte (classe `fleche`, et `fleche--gauche` / `fleche--haut`) ; le caractère → ← ↑ reste caché dans le HTML.
- **Voile** : sur téléphone et tablette, un noir dense passe sous le texte et les images de chaque section (classe `voile`), fondu en haut et en bas ; la gravure reste entière entre les blocs, sur la couverture et dans le menu. Sur ordinateur, le fond reste libre.
- **Dessins** : les emblèmes blancs de Maxime (`em-*.webp`) ouvrent les thèmes de Tatouages, le menu et la page Rendez-vous ; les croquis au crayon rouge sont tirés sur papier crème (`cadre papier`). Aucune image n'est penchée ni décalée, sur téléphone comme sur ordinateur : les images d'une même rangée sont droites et alignées. Les dessins arrivent en fondu, jamais flous : aucune animation de flou sur un dessin (sur Safari, un flou animé contre l'ombre du dessin pouvait rester figé).
- **Typographie** : IM Fell English (romain, italique) et IM Fell English SC (petites capitales), licence OFL. Grands titres qui prennent toute la largeur, chiffres romains, filets fins, lettrine rouge. Pas de cases ni de blocs de chiffres encadrés : les dessins des thèmes sont posés à même la gravure, sur un halo d'ombre.
- **Menu** : table des matières plein écran (`<dialog>`). Un rideau noir descend et couvre la page avant que rien n'apparaisse (la page ne se voit jamais sous les chapitres), puis s'éclaircit sur la gravure ; les chapitres montent un à un, l'emblème blanc du chapitre apparaît (en haut sur téléphone, à droite sur ordinateur). La page en cours est marquée en rouge, d'un losange. À l'ouverture, le focus va au menu lui-même : aucun lien n'est encadré comme s'il était choisi. Le son est rangé dans le pied du menu, avec son nom (« Son coupé » / « Son allumé »).
- **Boutons** : à angles droits, cernés ; plein (fond clair) pour l'action principale.

## Téléphone d'abord

Chaque disposition est d'abord pensée pour le pouce, puis élargie ; rien n'est une version d'ordinateur rétrécie. Calibré de 320 à 430 px de large, debout et à l'horizontale.

- **Barre du haut** (téléphone et tablette) : le nom à gauche, Menu à droite, rien d'autre. Dans le menu, « Fermer » prend la place exacte de « Menu ».
- **Une version allégée au téléphone** (règles `max-width: 767px`) : un seul bloc plein par page, le grand « Prendre rendez-vous » ; plus d'air entre deux chapitres. Les liens « Voir par thème », « Tous les flashs », « Voir le processus » ne sont plus encadrés de filets. Sous les cartes de l'accueil, le nom seul (et l'état d'un flash), sans emplacement ni mesures. Cartes de la page Flashs : sans « Flash n° … — Disponible » ni « Un seul exemplaire ». « Thème suivant » / « Tous les thèmes » (Tatouages) et « Étape suivante » (Processus) deviennent des lignes fléchées sous un filet, plus des pavés blancs. Pages du carnet : le nom seul, sans « Carnet » répété. Rien n'est retiré du HTML : tout reste affiché sur tablette et ordinateur.
- **Accueil** : la couverture tient dans l'écran, rien que le nom posé en bas de l'écran, chaque lettre sort du flou (au téléphone, « Tatoueur — Suisse romande » au-dessus). Au téléphone, le nom déborde dans les marges, presque d'un bord à l'autre ; la couverture couvre tout l'écran, même sous la barre flottante de Safari (`100lvh`), le nom restant posé au-dessus de cette barre : rien de la section suivante ne dépasse en bas. Pièces portées et flashs : des cartes toutes de la même taille, à glisser (deux et le bord de la suivante au pouce, quatre et le bord de la suivante sur ordinateur ; une rangée de quatre seulement tient la largeur). Du carnet à la peau : quatre images égales, deux par deux au pouce, côte à côte dès la tablette, sans frise ; sous chaque image, sur un filet, le chiffre rouge puis le mot, la phrase alignée dessous ; à la souris, le temps survolé reste en lumière, les autres s'effacent. Le manifeste et la phrase du studio apparaissent mot à mot, chaque mot sortant du flou (`data-revele="mots"`). Studio : le texte à côté du portrait en grand, de la colonne 6 au bord.
- **Grilles de pièces** (`pieces`) : deux colonnes au pouce, trois sur tablette, quatre sur ordinateur (ou `--colonnes`), toutes au format 3 / 4, la légende dessous. Plus de rangées à glisser.
- **Tatouages** : un thème à la fois (`js/themes.js`) ; l'adresse garde le thème (`tatouages#cranes`), le « retour » ramène au précédent puis aux quatre dessins. Les quatre emblèmes restent en onglets collés sous la barre, sur un noir plein qui passe sous son fondu : aucun jour entre les deux. Les onglets sont les quatre dessins de Maxime avec leur nom : celui du thème ouvert en pleine lumière, les autres dans l'ombre. Un thème : toutes ses images à la suite dans `.chapitre-piste`, en une frise (croquis, peau, films, autres pièces), toutes de la même taille et à la même hauteur : au pouce, elle glisse de côté, deux planches et le bord de la suivante, à la taille des pièces de l'accueil (sur tablette, deux et demie) ; sur ordinateur (écran d'au moins 600 px de haut), elle défile d'elle-même vers la gauche pendant qu'on descend la page (`js/frise.js`), la frise et la colonne du titre restant collées, centrées dans l'écran ; seul le titre « Du carnet à la peau » reste visible, « En mouvement » et « Les autres pièces » ne sont plus lus que par les lecteurs d'écran. Sur ordinateur, les onglets des thèmes sont centrés. Sur ordinateur, à droite, le dessin du thème, son titre et son texte restent en vue pendant qu'on fait défiler les images (comme la lettre du formulaire). Les deux parties des Flashs sont deux onglets côte à côte (chiffre et nombre de dessins sur une ligne, le nom dessous) : celle qui est ouverte en pleine lumière, chiffre rouge, soulignée de blanc sur le filet ; l'autre dans l'ombre.
- **Processus** : un cadre unique (`js/processus.js`) ; sous l'image, les quatre temps, puis une flèche pour revenir et un bouton qui dit où il mène (« Étape suivante : L'encre », puis « Prendre rendez-vous » au dernier temps) ; on peut aussi toucher un temps, glisser l'image ou utiliser les touches ← →. La nouvelle image se découvre de bas en haut ; seule la documentation de ce temps s'affiche (`processus#encre`). Rien sur l'image : ni compteur, ni flèches, ni texte d'aide. Deux versions : au téléphone, le cadre est carré et sans boutons dessous, on passe au temps suivant par le seul lien fléché du bas de la documentation (ou en touchant un temps) ; dès la tablette, la flèche et le bouton restent sous l'image et le bouton du bas est masqué. Les films sont au format 3 / 4 partout, téléphone compris.
- **Flashs** : onglets « Disponibles » / « Déjà tatoués » (`js/onglets.js`) ; un dessin tatoué se retourne sur la pièce portée (`js/retourne.js`). « Réserver ce dessin » ouvre le formulaire avec ce flash déjà choisi (`rendez-vous?flash=dague-et-roses#message`).
- **Rendez-vous** (en-tête sobre comme les autres pages, sans dessin sur le côté) : un formulaire classique (`js/composeur.js`) — prénom, demande (flash ou projet personnel), idée, emplacement, taille, jours de disponibilité, message libre. Chaque champ est une ligne à compléter (un filet dessous, pas de case) ; les jours se cochent d'un losange rouge. Au téléphone, le formulaire devient une fiche, comme un bon de commande : chaque champ est une case bordée d'un filet, jointe aux autres, son nom en petites capitales en haut ; la case s'éclaire quand on y écrit et sa ligne se trace en blanc (en rouge si elle est mal remplie) ; l'envoi reste sous la fiche. Le canal (WhatsApp, Instagram, e-mail) se choisit dans la barre d'envoi, sous le formulaire, en trois cases jointes à angles droits. Le canal adapte le formulaire (e-mail : adresse de réponse ; Instagram : compte), l'aperçu du message (une carte noire sous un filet, à droite et toujours en vue sur ordinateur ; absente au téléphone, où le formulaire reste seul), le bouton et l'envoi : WhatsApp (texte dans le lien), e-mail (objet et texte écrits), Instagram (message copié puis messagerie ouverte). Sur ordinateur, deux colonnes et rien au milieu : le formulaire sur sept colonnes à gauche (prénom et adresse côte à côte quand le canal en demande une), la carte sur les quatre dernières. Le studio : portrait sous plein cintre, les mots posés à son pied (quatre colonnes sur douze dès la tablette, la moitié de la largeur au téléphone ; même mesure sur l'accueil).
- **Visionneuse** : l'œuvre grandit depuis sa vignette ; on glisse de l'une à l'autre, on la tire vers le bas pour la reposer, et elle retourne à sa place.
- **Retour du téléphone** : le bouton ou le geste « retour » referme le menu ou la visionneuse au lieu de quitter la page.
- **Animations** : courtes sur téléphone (on y fait défiler vite), aucune ne fait attendre le pouce. D'une page à l'autre, la barre du haut ne bouge pas. Zones tactiles de 44 px, marges de sécurité (encoche).
- **Chapitres sur ordinateur** (dès 1024 px, `css/mise-en-page.css`) : sur la ligne du filet, le chiffre romain et le nom à gauche, le lien « voir » au bout de la ligne, à droite (au téléphone, il reste sous les images, sans filet). Le titre part du bord gauche, sa phrase se pose à droite, au pied du titre. Aucune marge vide à gauche. Le manifeste part du bord gauche et ouvre sur une lettrine rouge de deux lignes.
- **Tablette et ordinateur** : grille de 12 colonnes dès 768 px ; dès 1024 px, en-tête fixe à la place de la barre. Les images gardent la taille des pièces de l'accueil (un quart de la largeur) et la largeur est remplie sans case vide : sur Tatouages, la frise du thème sur huit colonnes à gauche (deux images et le bord de la troisième, partie du bord de l'écran), le dessin, le titre et le texte du thème collés sur les quatre de droite ; les boutons de thème toujours sous les images ; sur Processus, le cadre reste collé à gauche (c'est le seul élément collé) sur quatre colonnes à gauche et la documentation à droite, ses images par trois ; sur Flashs, deux planches côte à côte, chacune avec son dessin à gauche et son texte à droite ; sur Rendez-vous, la carte du message à droite des choix.

## Structure

```
├── index.html · flashs.html · tatouages.html · processus.html · rendez-vous.html · 404.html
├── favicon.ico · favicon.svg · apple-touch-icon.png · site.webmanifest · robots.txt
├── css/
│   ├── styles.css        point d'entrée, importe les autres
│   ├── reset.css
│   ├── base.css          polices, couleurs, liens, boutons, mouvement réduit
│   ├── fond.css          canevas du fond animé + repli fixe sans WebGL
│   ├── entete.css        en-tête (le nom seul sur téléphone, bandeau fixe sur ordinateur)
│   ├── barre.css         barre du haut (téléphone et tablette)
│   ├── menu.css          menu plein écran et ses animations
│   ├── mise-en-page.css  grille, sections, têtes de page, sommaires, révélations
│   ├── oeuvres.css       cadres, légendes, planches, tampon, pensées
│   ├── blocs.css         titre de bloc, croquis sur papier, du croquis à la peau, films, grilles de pièces
│   ├── accueil.css       ouverture, manifeste, grilles de pièces et de flashs, étapes du carnet à la peau, studio
│   ├── pages.css         registre des saisons, déroulé, canaux, soins, questions, 404
│   ├── tatouages.css     quatre dessins à choisir, onglets d'emblèmes, chapitres
│   ├── processus.css     cadre des quatre temps, documentation
│   ├── flashs.css        onglets, planches en grand, cartes qui se retournent
│   ├── rendez-vous.css   formulaire de demande
│   ├── visionneuse.css   œuvres en grand
│   └── pied.css
├── js/
│   ├── main.js           point d'entrée (module)
│   ├── fond.js · fond-gl.js · fond-shader.js · fond-pointeur.js   le fond animé
│   ├── menu.js           ouverture et fermeture du menu (rideau), emblèmes
│   ├── couche.js         le « retour » du téléphone referme le menu ou la visionneuse
│   ├── entete.js         en-tête qui se retire (ordinateur), petit nom de l'accueil
│   ├── themes.js         Tatouages : un thème à la fois
│   ├── processus.js      Processus : le cadre des quatre temps
│   ├── onglets.js        Flashs : disponibles, déjà tatoués
│   ├── retourne.js       Flashs : le dessin tatoué se retourne sur la peau
│   ├── composeur.js      Rendez-vous : le formulaire, message préparé et envoyé sur WhatsApp
│   ├── revele.js         apparition des images et des textes au défilement (mot à mot pour les grandes phrases)
│   ├── frise.js          Tatouages, ordinateur : la frise du thème défile de côté pendant qu'on descend
│   ├── visionneuse.js    œuvres en grand : envol depuis la vignette, glisser, tirer vers le bas, flèches, Échap
│   ├── melange.js        ordre aléatoire des flashs disponibles
│   └── video.js          vidéos lues seules quand elles sont à l'écran, bouton « Pause »
├── assets/
│   ├── img/              photos (tt-), flashs (fl-), carnet (cn-), studio (st-), emblèmes (em-*.webp, fond transparent), icônes, image de partage
│   ├── video/            extraits MP4 de 9 s + image d'attente
│   └── fonts/            IM Fell English
└── tools/
    └── build-preview.py  version tout-en-un pour un hébergement de maquette
```

## Placer une œuvre

Dans une grille de pièces, une œuvre n'a pas de placement à choisir : la grille les aligne toutes au même format.

```html
<div class="pieces" data-visionneuse>
  <figure class="oeuvre" data-revele="image">
    <div class="cadre"><img class="photo" src="assets/img/tt-dague.jpg" alt="…" loading="lazy" decoding="async" width="675" height="900" /></div>
    <figcaption class="legende"><span class="legende-titre">Main à la dague</span><span class="legende-lieu cap">Cuisse</span></figcaption>
  </figure>
</div>
```

- Deux colonnes sur téléphone, trois sur tablette, quatre sur ordinateur ; `--colonnes` (et `--colonnes-tablette`) en changent le nombre. Toutes les images en 3 / 4.
- Une pièce d'un thème de Tatouages se place dans la `.chapitre-piste` de son chapitre, après « Les autres pièces » ; une vidéo, après « En mouvement ». La frise s'allonge d'elle-même, rien d'autre à régler :

```html
<figure class="film">
  <div class="cadre"><video id="film-serpent" data-autoplay muted loop playsinline preload="none" poster="assets/video/v-serpent.jpg" aria-label="…"><source src="assets/video/v-serpent.mp4" type="video/mp4" /></video></div>
  <figcaption class="film-legende"><span class="film-titre">Serpent et main</span><button class="film-pause cap" type="button" data-pause aria-controls="film-serpent" hidden>Pause</button></figcaption>
</figure>
```

- `cadre papier` : un croquis sur sa feuille crème, droit, avec son ombre.
- Hors galerie (manifeste, studio, flashs), `--c` / `--h` placent un bloc sur 6 colonnes au téléphone, `--cd` / `--hd` sur 12 colonnes dès 768 px.
- `--r` sur le cadre : format hors galerie (`3 / 4` par défaut, `9 / 16`, `2 / 3`, `1 / 1`).
- `oeuvre--plein` : l'image touche les deux bords sur téléphone. `cadre--arche` : plein cintre.
- Dans un bloc `data-visionneuse`, chaque œuvre s'ouvre en grand ; la légende est reprise dans la visionneuse.
- Une vidéo : `<video data-autoplay muted loop playsinline preload="none" poster="…">` avec un `aria-label` ; elle se lance seule quand elle est à l'écran.

## Conventions

- Les vidéos sont muettes, en boucle, se lancent seules et ne tournent qu'à l'écran ; « Pause » sous un film l'arrête pour de bon. Mouvement réduit demandé : pas d'animation, vidéos à l'arrêt avec leurs commandes, fond en image fixe.
- Les révélations ne cachent que ce qui est sous l'écran au chargement ; sans script, tout est visible : les thèmes, les quatre temps et les deux parties des flashs se suivent, le formulaire laisse place à la liste de ce qu'il faut écrire.
- Le fond est plafonné (30 images/s, résolution limitée, pause quand l'onglet est caché). Sans WebGL, la gravure fixe s'affiche en CSS. Il faut servir le site en HTTP (la texture ne charge pas en `file://`).
- En-tête, barre du haut, menu et pied sont identiques sur toutes les pages : une modification se reporte dans chaque fichier HTML.
- **Un seul appel au rendez-vous par page** : le grand « Prendre rendez-vous » du pied de page (il mène droit au formulaire, `rendez-vous.html#message`). Aucun bouton de rendez-vous juste avant lui : ni sous le studio de l'accueil, ni au bas de « Réserver un flash », ni au dernier temps du Processus (au téléphone, ce temps finit sur ses pièces cicatrisées). Au téléphone, le portrait du studio prend la moitié de la largeur.

## Lancer en local

```
python3 -m http.server 8000
```

puis ouvrir `http://localhost:8000/`.

## À compléter avant la mise en ligne

- **WhatsApp de Maxime** : le lien « WhatsApp » du pied de page de Rendez-vous est marqué `data-a-completer="whatsapp"`. Remplacer son `href="#"` par `https://wa.me/41791234567` (indicatif et numéro, sans « + » ni espaces). Le formulaire reprend ce numéro tout seul ; tant qu'il manque, WhatsApp s'ouvre sans destinataire.
- **Instagram et e-mail de Maxime** : les liens sont marqués `data-a-completer="instagram"` et `data-a-completer="e-mail"` (menu, pied de page, page Rendez-vous). Remplacer leur `href="#"` par l'adresse du compte et par `mailto:…`. Le bouton « Envoyer par e-mail » du message préparé reprend cette adresse tout seul ; tant qu'elle manque, la messagerie s'ouvre sans destinataire.
- **Adresse du site** : une fois le domaine connu, passer `og:image` en adresse absolue (`https://…/assets/img/partage.jpg`) pour les aperçus de partage, et remettre `<base href="/">` dans `404.html` (aujourd'hui `/Max-tattoo/`, le dossier du site sur GitHub Pages) : sinon la page introuvable s'affiche sans style.
- Contenus à relire avec Maxime : notes de la page Processus (écrites dans sa voix), tailles et emplacements des flashs, saisons passées, date de mise à jour du catalogue.

## Carrousels et vidéo

- **Carrousels** (`css/carrousel.css`, `js/carrousel.js`) : pièces portées et flashs de l'accueil, flashs disponibles et déjà tatoués (les pièces des thèmes de Tatouages sont dans la frise du chapitre, plus en carrousel). On fait défiler sans cliquer (scroll-snap) ; le clic ouvre la visionneuse. Au doigt (écran tactile), pas de repère « 1 / 4 » sous la rangée : la carte qui dépasse suffit. Flashs de la page Flashs au téléphone : une carte aux deux tiers de la largeur, juste assez pour son bouton sur une ligne. Pour qu'une rangée en soit un : classes `carrousel` et attribut `data-carrousel`.
- **Date des flashs tatoués** : mention « Tatoué · 2026 » sous chaque flash tatoué (à corriger par la vraie date).
- **Vidéo du processus** : déposer `assets/video/processus-maxime.mp4` et `processus-maxime.jpg`, puis retirer l'attribut `hidden` du bloc `data-video-processus` dans `processus.html` (le style du bloc reste à ajuster).
- **Crédit photo** : « Photos : Nella Stücker » dans le pied de page.

## Adresses sans « .html »

Les liens du site visent `flashs`, `tatouages`, `processus`, `rendez-vous` et `./` (l'accueil), sans extension : GitHub Pages sert `flashs` comme `flashs.html`. Arrivé par une ancienne adresse en `.html`, `js/main.js` raccourcit la barre d'adresse sans recharger. En local, `python3 -m http.server` ne sait pas faire ce lien : ouvrir les pages par leur nom de fichier, ou utiliser un serveur qui ajoute `.html` (comme Netlify, Vercel ou GitHub Pages).
