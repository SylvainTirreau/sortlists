# sortlists

Webapp Sortlists : trier une liste d'éléments par comparaisons par paires, en
induisant par transitivité les réponses pour réduire le nombre de questions posées.

Le code source de l'application se trouve dans `workshop/webapp`.

## Documentation

La vision de l'application et la documentation complète sont reprises en Markdown
dans `docs/` :

- [`docs/vision.md`](docs/vision.md) : l'application telle qu'elle doit être au
  final, et le projet d'espace utilisateurs et de portail d'outils.
- [`docs/documentation.md`](docs/documentation.md) : documentation complète :
  utilisation, algorithme, exemples d'utilisation, développement, évolutions
  prévues.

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

La commande vérifie les types (tsc), compile le TypeScript en un bundle minifié
(esbuild), compile les feuilles de style (sass, avec import sélectif de Bootstrap)
et régénère `dist/bundle.js` et `dist/main.css`. `dist/index.html` est un fichier
statique : il n'est pas généré par le build.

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
