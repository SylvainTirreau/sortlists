# Prioritizer / Sortlists : vision de l'application

> Porté depuis `prioritizer-website-dist/htdocs/fr/index.html` (site du projet, 2021),
> relu le 21/12/2026. Les captures et icônes référencées vivent dans `docs/img/`.

Une application pour faire le ménage dans ses priorités ou ses préférences.

## Démarrage rapide

L'utilisation se résume à trois étapes simples. Pour bien les visualiser, l'exemple
pris est volontairement très simple : des fruits. L'application est bien plus utile
pour des choses plus complexes à prioriser (voir les
[exemples d'utilisation](documentation.md#exemples-dutilisation)).

### Étape 1 : établir la liste

Vous établissez la liste des choses à prioriser. Soit vous chargez un fichier texte
contenant la liste (une chose par ligne) via l'icône de chargement
(![icône charger](img/icon-load-file.png)), soit vous entrez les éléments un par un
dans le champ dédié en validant avec l'icône d'ajout
(![icône ajouter](img/icon-add.png)). Quand la liste est complète, le lancement du tri
se fait via le logo (![logo](img/logo.png)).

![Capture 1](img/prioritizer-capture1.png)

### Étape 2 : répondre aux duels

Vous choisissez quel élément est pour vous le plus intéressant des deux fournis.
Une fois le choix fait, vous pouvez le valider
(![icône valider](img/icon-validate-next.png)), revenir au choix précédent
(![icône précédent](img/icon-previous.png)), ou abandonner cette liste
(![icône annuler](img/icon-cancel.png)). En bas à droite, une barre de progression
indique où vous vous trouvez dans le processus. NB : l'algorithme induit des réponses
à partir de celles que vous avez déjà données ; plus vous répondez à des questions,
plus la barre avance toute seule, sans que vous ayez à répondre aux questions
restantes.

![Capture 2](img/prioritizer-capture2.png)

### Étape 3 : lire les résultats

Arrivé à la fin du processus, l'algorithme vous retourne une liste triée. Vous avez
alors le choix de recommencer la priorisation depuis le début, de copier la liste
triée dans le presse-papier (pour la coller dans l'application que vous voulez :
mail, tableau, traitement de texte...), d'exporter la liste en format CSV, ou de
fermer sans sauvegarder.

![Capture 3](img/prioritizer-capture3.png)

## Pourquoi cette application ?

En un mot : pour nous aider à prendre des décisions. Mais pas seulement.

### L'importance des priorités

Beaucoup de mentors de l'organisation et du développement personnel, de David Allen
à Stephen R. Covey, insistent sur la nécessité de donner la « priorité aux priorités »
et sur l'importance de bien établir ses priorités. Seulement, plus la liste de choses
à prioriser est longue, plus il est difficile de s'en sortir. Combien de fois cela
nous est-il arrivé de tout qualifier d'urgence absolue, et de foncer dans le mur
parce que nous n'avons pas su faire passer une chose avant une autre ?

### Trier dans des préférences

Un aspect plus ludique : déterminer dans une liste de choses (personnes, activités
relationnelles, aliments, films, musiques, livres, etc.) ce qui est le plus important
pour nous et ce qui l'est moins, ce que nous aimons le plus et ce que nous aimons le
moins. La liste des choses à prioriser est infinie...

## Comment ça marche ?

L'application prend la liste que vous lui donnez à « manger », puis elle vous pose
une série de questions. À partir de vos réponses, l'algorithme va induire des choix
qui découlent automatiquement de vos réponses. Pour en savoir plus, voir
[l'algorithme](documentation.md#lalgorithme).

Le processus de tri est très fortement simplifié et il est très reposant car il vous
demande de ne définir des priorités qu'entre deux choses à chaque fois. L'application
se charge de retenir vos choix, d'induire d'autres choix (fiables !) à votre place,
et de vous sortir une liste toute triée avec vos priorités (et non les siennes).
Vous pouvez exporter la liste en format tableur ou bien l'enregistrer dans
l'application pour la recalculer après, si vous avez besoin de rajouter des éléments
ou si vos priorités ont changé entre temps.

## Espace utilisateurs et portail d'outils (décision du 21/12/2026)

Objectif : un sous-domaine `outils.tirreau.fr` regroupant tous les outils, avec un
espace utilisateur administré. Pour chaque application enregistrée sur le portail,
l'admin définit des fonctionnalités :

- gratuites sans connexion ;
- gratuites avec connexion ;
- payantes avec connexion.

Pour Prioritizer/Sortlists, les fonctionnalités prévues sont celles décrites dans la
[documentation](documentation.md) (sauvegarde des listes, recalcul, export, tri
multi-critères, etc.).
