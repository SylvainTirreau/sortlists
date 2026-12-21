# Prioritizer : documentation

> Porté depuis `prioritizer-website-dist/htdocs/fr/documentation/index.html` (site du
> projet, 2021). Certaines sections décrivent l'application bureautique historique
> (Python/PyQt, menus, raccourcis clavier, fichiers `.prtz`) : elles sont conservées
> car elles fixent le comportement attendu ; la refonte web (ce dépôt) reprend ces
> principes. Les coquilles du texte original ont été corrigées à la reprise.

## Utilisation

L'application se réduit à trois étapes principales : créer une liste d'éléments,
répondre aux questions, et lire les résultats. Elle vous donne aussi la possibilité
de sauvegarder vos listes.

Notez qu'il existe une aide contextuelle : lorsque vous passez votre souris sur un
élément, un texte s'affiche dans la barre de statut en bas à gauche vous indiquant de
quoi il s'agit. Des bulles indiquent également rapidement quel est l'élément
interactif sur lequel se trouve la souris.

Dans chacune des étapes du traitement (créer une liste, la trier, visualiser les
résultats), il est possible d'annuler le processus en cours en cliquant sur
l'icône d'annulation (![icône annuler](img/icon-cancel.png)). Dans ce cas, il vous
est demandé de sauvegarder les modifications ou non.

### Créer une liste d'éléments à prioriser

#### Créer ou ouvrir une liste

- Cliquez sur Fichier > Nouvelle liste pour créer une liste de choses à prioriser,
  ou appuyez sur Ctrl+N.
- Cliquez sur Fichier > Ouvrir pour ouvrir une liste que vous avez déjà enregistrée,
  ou appuyez sur Ctrl+O.

#### Charger un fichier texte

- Pour charger une liste via un fichier texte, cliquez sur
  ![icône charger](img/icon-load-file.png) et choisissez le fichier `.txt` à charger.
- Cette étape vous évite d'entrer les éléments un par un : dans un fichier texte,
  vous mettez un élément à prioriser par ligne, et le chargement peuple la liste.
- Il est possible de charger plusieurs fichiers : les éléments du deuxième fichier
  viennent s'insérer en dessous des éléments du premier (chargez un premier fichier,
  validez, puis chargez-en un second). Il n'y a pas de limite à la taille de vos
  listes ; notez cependant que plus vous avez d'éléments, plus votre liste sera
  longue à trier.
- Il est possible de charger un ou plusieurs fichiers, puis de compléter la liste
  avec des éléments saisis manuellement (voir plus bas).
- L'ordre des éléments de votre liste n'a aucune importance : l'application va vous
  aider à les trier par la suite.

#### Peupler la liste manuellement

- Pour peupler la liste manuellement, entrez l'élément à prioriser dans le champ
  dédié, puis cliquez sur ![icône ajouter](img/icon-add.png) ou appuyez sur la
  touche Entrée.

#### Supprimer des éléments de la liste

- Pour supprimer un élément en particulier, cliquez sur
  ![icône corbeille](img/delete.png) située sur la ligne de l'élément à supprimer.
  Attention : l'élément est supprimé pour l'instant sans demande de confirmation.
- Pour supprimer tous les éléments de la liste, cliquez sur
  ![icône corbeille](img/delete.png) située à côté du bouton d'ajout
  (![icône ajouter](img/icon-add.png)). Attention : les éléments sont supprimés pour
  l'instant sans demande de confirmation.

### Calculer les priorités

- Le calcul des priorités se lance en cliquant sur le logo
  (![logo](img/logo.png)) une fois que votre liste contient tous les éléments que
  vous souhaitez trier.
- L'application ne vous donne que deux choix à départager à la fois. Vous cliquez
  sur l'élément que vous estimez être le plus important des deux, et vous cliquez
  sur ![icône valider](img/icon-validate-next.png) pour valider votre choix.
- Vous pouvez revenir au choix précédent en cliquant sur
  ![icône précédent](img/icon-previous.png). Dans ce cas, le choix précédent est
  annulé et vous devez le refaire pour continuer à trier votre liste. Il est
  possible de remonter ainsi jusqu'au début de la liste et donc d'annuler tous les
  choix. Si l'on est à la fin de la liste, il est aussi possible de recommencer le
  calcul quand les résultats sont donnés (voir Résultats).
- Une barre de progression, dans la barre de statut en bas à droite de l'écran, vous
  indique où vous vous trouvez dans le processus. Cette barre a tendance à évoluer
  de plus en plus vite au fur et à mesure que l'on avance : plus vous répondez à de
  questions, plus l'algorithme a de données pour induire des réponses que vous
  n'aurez pas à donner.

### Résultats

- Le résultat vous est donné dès que l'algorithme a un résultat pour chacune de ses
  questions.
- Une fois le résultat donné, vous pouvez faire 5 choses :
  1. Recommencer : relance le calcul de zéro ; tous vos choix précédents sur cette
     liste sont annulés.
  2. Copier la liste triée : copie (équivalent de Ctrl+C) la liste triée dans votre
     presse-papier. Vous pouvez ainsi coller (Ctrl+V) cette liste où vous le
     souhaitez (traitement de texte, mail, organisateur, etc.).
  3. Exporter : exporte la liste en format tableur (`*.csv`). Il vous sera demandé
     un nom de fichier et un emplacement sur vos supports.
  4. Fermer : ferme cette liste et revient à l'écran d'accueil de l'application.
  5. Enregistrer les résultats : Fichier > Enregistrer, ou Ctrl+S.

### Sauvegarder vos listes

À tout moment vous pouvez sauvegarder vos listes en cliquant sur Fichier >
Enregistrer ou en appuyant sur Ctrl+S. Vous rechargez vos listes via le menu
Fichier > Ouvrir ou Ctrl+O. Les fichiers de liste (format `*.prtz`) sont enregistrés
sur vos propres supports.

## Comment ça marche ?

### L'algorithme

« C'est cadeau... »

- L'algorithme va d'abord prendre tous les éléments de votre liste et leur attribuer
  un identifiant unique.
- Il va ensuite construire les questions de telle sorte qu'il puisse induire des
  réponses par transitivité. Par exemple, pour les éléments à prioriser `A`, `B` et
  `C`, les questions seront construites de cette façon :
  - 1er choix : A ou B ?
  - 2e choix : B ou C ?
- L'algorithme va alors induire des réponses via transitivité au fur et à mesure de
  vos réponses. Par exemple, pour conserver l'exemple ci-dessus :
  - si A > B et si B > C alors A > C ;
  - si A < B et si B < C alors A < C.
- L'algorithme note chaque réponse donnée avec des points. Il peut arriver que des
  éléments aient le même score à la fin du processus. Dans ce cas, l'algorithme est
  chargé de ne donner aucun résultat tant qu'il n'a pas départagé tout le monde
  (tant qu'il y a des doublons dans les scores), en s'appuyant sur les comparaisons
  déjà connues. En conservant l'exemple ci-dessus :
  - score de A = 6 ;
  - score de B = 6 ;
  - et A > B ;
  - donc : score de A = 7, score de B = 6.

### Les mises à jour

Des mises à jour sont effectuées. Elles vous sont proposées au téléchargement quand
elles sortent. Vous pouvez les accepter ou les refuser, mais il est conseillé de les
accepter.

## Exemples d'utilisation

### Tâches professionnelles et privées

L'utilisation la plus basique de cet outil concerne les tâches, tant professionnelles
que personnelles. Plus la liste des tâches est longue, plus il est difficile de
donner des ordres de priorité.

Tâches professionnelles : est-ce que l'action pour tel ou tel client est prioritaire
par rapport à une autre, est-ce que d'autres tâches de gestion ne sont pas plus
importantes ? Il est conseillé ici de regrouper les tâches de façon générale (toutes
les tâches professionnelles ensemble), mais vous pouvez tout aussi bien adopter
d'autres critères de priorité qui serviront à départager vos tâches, par exemple :

- l'énergie que demandent les tâches en question ;
- l'importance que vous accordez au client ;
- la durée de la tâche ;
- les délais restants ;
- le coût de chaque tâche ;
- etc.

L'intérêt de Prioritizer est qu'avec une même liste de tâches, vous pouvez
enregistrer plusieurs fichiers qui comportent certes les mêmes tâches, mais chaque
liste est triée avec un critère de priorité différent. Vous pouvez par exemple
enregistrer un fichier `taches_pro_energie.prtz`, un autre `taches_pro_delais.prtz`,
etc. Il vous suffit ensuite de mettre en parallèle ces listes dans un tableur pour
ressortir vos ordres de priorité. Il est prévu que ce genre de corrélations soient
automatisées (voir Évolutions).

Tâches privées : le principe est le même, avec des critères de priorité différents.
On peut imaginer de classer les tâches personnelles selon l'importance de telle ou
telle tâche pour :

- votre vie de couple, vos enfants, et le reste de votre famille ;
- l'amélioration de votre environnement ;
- votre santé physique ;
- votre santé mentale ;
- l'amélioration de votre situation financière ;
- etc.

### Développement personnel

Prioritizer est un outil qui peut être utilisé avec une réelle plus-value dans tout
ce qui concerne le développement personnel. Il est possible de trouver sur Internet
des listes de toutes sortes d'éléments utiles. Voici des exemples de choses sur
lesquelles appliquer des tris de priorités :

- trier nos compétences et nos habiletés ;
- établir des critères de choix d'une entreprise (pour y travailler ou pour la
  recruter) ;
- faire un tri dans nos valeurs et dans ce qui est important pour nous dans la vie ;
- établir les types de personnes avec qui nous aimons être en contact ou travailler ;
- établir des critères de choix d'environnements de vie ;
- établir nos centres d'intérêts préférés ;
- connaître les emplois ou les réalisations professionnelles que vous avez le plus
  aimés ;
- connaître nos traits dominants ;
- etc.

### Goûts

Abraham Maslow, dans un de ses livres, a fait état d'une expérience avec des souris
dans laquelle on provoquait une carence différente chez plusieurs sujets, puis on
donnait le choix à tous les sujets de manger plusieurs types de nourriture, tous les
individus ayant les mêmes choix. Il s'est avéré que les sujets porteurs de carences
allaient automatiquement, par goût, vers les aliments qui leur donnaient les
nutriments dont ils étaient carencés. Parfois, nos goûts révèlent nos besoins
profonds et nos manques. La liste des choses que vous pouvez trier est infinie :

- des types de films, livres, musiques, etc. ;
- des fruits, des légumes, des plats, des desserts, etc. ;
- des couleurs ;
- des odeurs ;
- des vêtements ;
- etc.

### Autres

N'hésitez pas à partager les différentes choses que vous avez priorisées ou triées.

## Développement

### Le code source

- Historique : application bureautique Python, code source dans
  `SylvainTirreau/prioritizer-website-src` ; environnement Python 3.5.3
  (virtuel ou machine), puis `pip install -r requirements.txt` à la racine du dépôt.
- Refonte web : ce dépôt (`sortlists`).

### Organisation du code (application bureautique historique)

- `prioritizer/main.py` : lancement de l'application.
- `prioritizer/etc` : tout fichier qui ne sert pas à faire tourner l'application
  mais qui lui est lié (par exemple des travaux et des essais sur l'algorithme).
- `prioritizer/interfaces` : tout ce qui est lié à l'interfaçage.
  - `compute_list.py` : mécanique du widget de calcul des priorités (le choix entre
    deux éléments).
  - `inputs.py` : principalement les textes des bulles d'aide et des messages de
    la barre de statut.
  - `list.py` : mécanique du widget de peuplement de la liste des éléments à trier.
  - `main_window.py` : mécanique de la fenêtre principale, dans laquelle s'affichent
    les widgets.
  - `results.py` : mécanique du widget d'affichage des résultats.
- `prioritizer/libs` : tout fichier de routine qui ne concerne ni l'interfaçage, ni
  les ressources, ni les tests.
  - `data.py` : gère les données (stockage, sauvegarde, initialisations, etc.).
  - `duplications.py` : gère tous les doublons de score.
  - `event_filters.py` : gestion des mouvements de souris et du curseur ; fait
    notamment apparaître les messages dans la barre de statut.
  - `styles.py` : gère les styles graphiques de l'application.
  - `tooltips.py` : gère les bulles d'aide.
  - `transitivity.py` : algorithme d'induction des réponses.
  - `update.py` : système de mise à jour de l'application.
  - `utils.py` : utilitaires pour des tâches purement utiles et inclassables.
  - `widgets.py` : gère les éléments de widget non générés par Qt Designer mais par
    du code PyQt.
- `prioritizer/resources` : ressources graphiques.
  - `img` : images de l'application.
  - `ui` : fichiers d'interfaces créés avec Qt Designer.
- `prioritizer/tests` : tests unitaires, principalement portés sur l'algorithme afin
  de conserver la validité de ses résultats.

### Évolutions

#### Versions

- 0.x : versions de développement.
- 1.x : versions francophones.
- 2.x : versions anglophones.
- 3.x : ajout de fonctionnalités de traitement multi-listes.

#### Évolutions envisagées

- Développer la possibilité d'additionner plusieurs listes des mêmes éléments triées
  avec des critères de priorité différents, afin d'en dégager des priorités classées
  sur plusieurs critères (additionner les scores reçus par chaque élément sur toutes
  les listes).
- Développer la possibilité de croiser plusieurs listes de mêmes éléments triées
  selon plusieurs critères différents et, par corrélations, d'en dégager une liste de
  priorités effectuée selon plusieurs critères, en donnant la possibilité de
  prioriser les critères (le critère de priorité X est-il plus important que le
  critère Y ?).
- Toute autre idée d'évolution est bienvenue.

## Identité visuelle

L'idée de départ était d'illustrer un tableau noir sur lequel on liste nos éléments à
prioriser, de telle sorte que l'on puisse effacer les éléments pour finalement les
lister dans l'ordre qui correspond à nos priorités. La couleur qui se marie le mieux
au noir étant une couleur vive, le jaune a semblé être le plus approprié.

## Confidentialité

- L'application ne conserve elle-même aucune donnée et n'en transmet aucune.
- Vos fichiers de liste (format `*.prtz`) sont enregistrés uniquement sur vos
  propres supports (disques durs, clés USB, pièces jointes de mail, etc.).
- La seule communication avec le serveur concerne la vérification d'une mise à
  jour ; votre IP n'est pas récupérée pendant la procédure.
- Le site web ne dépose pas de cookies sur votre machine et votre IP n'est pas
  récupérée.

Pour toute question liée à vos données personnelles, contactez-moi.

## Participer

Si vous souhaitez participer au projet (développement, traduction, graphisme,
etc.), contactez-moi.
