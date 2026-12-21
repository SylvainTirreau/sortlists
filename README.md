# sortlists

Webapp Sortlists : trier une liste d'éléments par comparaisons par paires, en
induisant par transitivité les réponses pour réduire le nombre de questions posées.

Le code source de l'application se trouve dans `workshop/webapp`.

## Cloner le dépôt

```bash
git clone https://github.com/SylvainTirreau/sortlists.git
cd sortlists
```

## Générer la version de distribution (dist/)

Prérequis : Node.js et npm installés.

```bash
cd workshop/webapp
npm install
npm run build
```

La commande compile le TypeScript et les feuilles de style (mode production) et
régénère `dist/bundle.js` et `dist/main.css`. `dist/index.html` est un fichier
statique : il n'est pas généré par webpack.

`dist/` étant versionné dans le dépôt, reconstruire et committer le bundle après
toute modification du `src/` :

```bash
npm run build
git add dist/bundle.js dist/main.css
git commit -m "Rebuild du bundle dist/."
git push
```

## Serveur de développement

```bash
cd workshop/webapp
npm run watch
```

L'application est servie sur http://localhost:9000, avec recompilation à la
volée à chaque modification du `src/`.
