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
    // Chromatic : une seule capture par story, avec light et dark côte à côte.
    // Même nombre de snapshots qu'avant, mais les deux thèmes sont vérifiés.
    chromatic: {
      modes: {
        'light + dark': { theme: 'side-by-side' },
      },
    },
  },
});
