import { defineMain } from '@storybook/react-vite/node';
import remarkGfm from 'remark-gfm';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    {
      name: "@storybook/addon-docs",
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: { remarkPlugins: [remarkGfm] },
        },
      },
    },
  ],
  "framework": "@storybook/react-vite",
  // Logo Noelse et favicon de l'interface Storybook (voir .storybook/manager.ts).
  staticDirs: ['./brand'],
  // Ordre du menu = ordre des pages du fichier Figma du design system.
  // Les exemples du modèle Storybook restent tout en bas.
  storySorts: [
    {
      order: [
        'Catalog',
        '01 Foundations', ['Colors', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Accessibility'],
        '02 Assets',
        '03 Atoms',
        '04 Molecule',
        '05 Layout',
        '06 Patterns', ['Overview', 'Screen template', 'Keyboard', 'Form', 'Code entry'],
        '*',
        'Exemples (modèle Storybook)',
      ],
    },
  ],
});