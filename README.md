# Design system Noelse

Le code du design system : les composants React, leur documentation Storybook et les tokens qui viennent de Figma.

- **Storybook en ligne (toujours à jour)** : https://main--6b12e620f143ddd1d54475b8.chromatic.com
- **Source de vérité** : le fichier Figma du design system. Le code suit Figma, pas l'inverse.

---

## Plan du dépôt : tu cherches quoi ?

| Tu cherches… | Va dans… |
|---|---|
| Un composant (son code, son style, ses stories, sa doc) | `src/components/<NomDuComposant>/` |
| La page **Catalog** (tous les composants en cartes, avec une recherche) | `src/catalog/` (elle se remplit toute seule) |
| Les pages Couleurs, Typographie, Espacements, Rayons, Ombres | `src/foundations/` (pages créées automatiquement depuis les tokens) |
| Les icônes partagées entre composants | `src/icons/` |
| Les tokens exportés de Figma | `tokens/` (voir `tokens/README.md`) |
| Les **patterns** (règles d'écran et de parcours, lisibles par une IA) | `src/patterns/` |
| Les guides écrits pour les humains | `docs/` |
| Les exemples d'écrans du modèle Storybook (Header, Page), rangés tout en bas du menu | `src/examples/` |

Tout le reste, c'est la **machinerie**. Tu n'as pas besoin d'y aller :

| Dossier ou fichier | À quoi il sert |
|---|---|
| `.storybook/` | Réglages de Storybook (menu, thème clair et sombre, polices) |
| `.github/` | Automatisations GitHub : publie le Storybook sur Chromatic à chaque PR |
| `scripts/` | Transforme les tokens Figma en variables CSS et en pages Foundations |
| `public/`, `index.html`, `src/App.tsx`, `src/main.tsx` | Petite application de démarrage, pas utilisée par Storybook |
| `package.json`, `tsconfig*.json`, `vite.config.ts`… | Configuration technique du projet |

---

## Dans un dossier de composant

Chaque composant a **son propre dossier**, qui contient tout ce qui le concerne. Exemple avec `Chip` :

```
src/components/Chip/
├── Chip.tsx          ← le composant (le code)
├── Chip.css          ← son style (uniquement avec des tokens)
├── Chip.stories.tsx  ← ses exemples dans Storybook (variantes, « In context »)
├── Chip.mdx          ← sa page de documentation
└── assets/           ← images utilisées dans les exemples (facultatif)
```

---

## Les règles pour ajouter un composant

1. **Même nom que dans Figma.** Si le composant s'appelle `Chip` dans Figma, son dossier et ses fichiers s'appellent `Chip`.
2. **Un dossier par composant** dans `src/components/`, avec les 4 fichiers ci-dessus. Rien à toucher ailleurs : Storybook le trouve tout seul.
3. **Uniquement des tokens** dans le CSS (`var(--color-…)`, `var(--space-…)`…). Jamais de couleur copiée à la main : c'est ce qui fait marcher le mode sombre.
4. **On ne modifie jamais `tokens/` à la main.** Un token change dans Figma, puis arrive ici par une PR.
5. **Même rangement que dans Figma.** Le menu de Storybook reprend les pages du fichier Figma. Dans `Nom.stories.tsx`, le `title` commence par la page Figma où vit le composant :

   | Page Figma | `title` dans la story |
   |---|---|
   | 01 Foundations | `'01 Foundations/…'` (pages créées automatiquement, rien à faire) |
   | 02 Assets | `'02 Assets/Icons'`… |
   | 03 Atoms | `'03 Atoms/Button'`, `'03 Atoms/Chip'`, `'03 Atoms/Notif'` |
   | 04 Molecule | `'04 Molecule/TextField'`… |
   | 05 Layout | `'05 Layout/…'` |

   Une section sans composant n'apparaît pas dans le menu : elle se montre toute seule dès qu'un composant y arrive.
6. **Une phrase pour le Catalog.** Dans `Nom.stories.tsx`, juste sous le `title`, écris la phrase qui s'affiche sous le nom du composant sur la page Catalog :

   ```ts
   parameters: { docs: { description: { component: 'Une phrase qui dit à quoi sert le composant.' } } },
   ```

   L'aperçu de la carte, c'est la story `Default`. Le composant apparaît dans le Catalog tout seul, rien d'autre à toucher.
7. Le pas à pas complet est dans [`docs/figma-to-storybook.md`](docs/figma-to-storybook.md).

---

## Commandes utiles

| Commande | Ce qu'elle fait |
|---|---|
| `npm install` | Installe le projet (une seule fois) |
| `npm run storybook` | Ouvre Storybook sur ton ordinateur |
| `npm run build-storybook` | Construit le Storybook (ce que fait Chromatic à chaque PR) |
| `npm run tokens` | Régénère les variables CSS depuis `tokens/tokens.json` |
