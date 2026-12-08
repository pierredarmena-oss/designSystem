import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { themeGlobalType, withTheme } from './theme';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: { theme: themeGlobalType },
  initialGlobals: { theme: 'light' },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    // Panneau « Accessibility » (addon a11y) : chaque story est scannée par axe-core
    // en light ET en dark (mode côte à côte). 'todo' = les problèmes s'affichent en
    // avertissement jaune, sans bloquer la PR, le temps de corriger les couleurs dans Figma.
    // Quand tout est vert, passer à 'error' pour qu'une régression bloque la PR.
    a11y: { test: 'todo' },
    // Chromatic : une seule capture par story, avec light et dark côte à côte.
    // Même nombre de snapshots qu'avant, mais les deux thèmes sont vérifiés.
    chromatic: {
      modes: {
        'light + dark': { theme: 'side-by-side' },
      },
    },
  },
});
