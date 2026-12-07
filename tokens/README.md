# Tokens : de Figma au code

1. **Figma** : le plugin TokensBruecke exporte les variables du fichier Design system et ouvre une PR qui remplace `tokens/tokens.json`.
2. **Code** : `scripts/build-tokens.mjs` lit ce fichier et fabrique `src/tokens.css` (les variables CSS utilisées par les composants). Il tourne tout seul avant Storybook et avant chaque build.
3. **Relecture** : Chromatic publie le Storybook de la PR et montre les composants dont l'apparence a changé.

À savoir :

- `src/tokens.css` n'est pas dans le repo : il est recréé à chaque fois. Pour le régénérer à la main : `npm run tokens`.
- Le nom d'une variable CSS vient du nom Figma : collection + groupe + nom (`Semantic colors` › `text/pro account` donne `--color-text-pro-account`). Renommer une variable dans Figma renomme donc la variable CSS, ce qui peut casser un composant (Chromatic le montrera).
- Les collections reprises sont listées dans `scripts/tokens-lib.mjs` (`PREFIXES`). Les autres, comme `Text string`, sont ignorées.
- L'ombre vient des styles d'effet Figma (`Effect-styles`). La police n'est pas une variable Figma : elle est dans `tokens/manual.css`, à modifier à la main.
- Les pages **Foundations** de Storybook lisent aussi `tokens/tokens.json` : elles se mettent à jour toutes seules à chaque Push Figma.
- Réglages du plugin : format DTCG activé, couleurs en hex, un seul fichier (pas de découpage par collection ou par mode).
