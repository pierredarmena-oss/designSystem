// Habillage de l'interface Storybook (barre latérale, barre d'outils, onglet du navigateur).
// Ce fichier ne touche pas aux composants : il change seulement le « cadre » autour.
//
// Les couleurs reprennent les tokens de src/tokens.css (on écrit les codes hex,
// car le thème Storybook ne lit pas les variables CSS). Si un de ces tokens change
// dans Figma, pense à mettre à jour la valeur ici aussi.
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const commun = {
  brandTitle: 'Noelse Design System', // texte alternatif du logo
  brandUrl: './', // clic sur le logo = retour à l'accueil
  brandTarget: '_self',
  fontBase: "'Quicksand', sans-serif", // --font-family
  fontCode: 'ui-monospace, Menlo, monospace',
  appBorderRadius: 12, // --radius-md
  inputBorderRadius: 8, // --radius-sm
};

const clair = create({
  ...commun,
  base: 'light',
  brandImage: './noelse-logo.svg', // logo noir
  colorPrimary: '#0a0a0a', // neutral/n950
  colorSecondary: '#0a0a0a', // élément sélectionné dans le menu
  appBg: '#ffffff', // bg/default : barre latérale blanche
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appHoverBg: '#f5f5f5', // bg/subtle
  appBorderColor: '#e5e5e5', // neutral/n200
  textColor: '#0a0a0a', // text/default
  textMutedColor: '#737373', // text/subtle
  textInverseColor: '#ffffff', // text/inverse
  barBg: '#ffffff',
  barTextColor: '#737373',
  barHoverColor: '#0a0a0a',
  barSelectedColor: '#0a0a0a',
  inputBg: '#ffffff',
  inputBorder: '#d4d4d4', // border/subtle
  inputTextColor: '#0a0a0a',
  buttonBg: '#f5f5f5',
  buttonBorder: '#d4d4d4',
  booleanBg: '#f5f5f5',
  booleanSelectedBg: '#ffffff',
});

const sombre = create({
  ...commun,
  base: 'dark',
  brandImage: './noelse-logo-dark.svg', // logo blanc
  colorPrimary: '#ffffff',
  colorSecondary: '#89adf7', // interactive/i400 : bleu lisible sur fond noir
  appBg: '#0a0a0a', // bg/default (dark)
  appContentBg: '#0a0a0a',
  appPreviewBg: '#0a0a0a',
  appHoverBg: '#393939', // bg/subtle (dark)
  appBorderColor: '#393939', // border/subtle (dark)
  textColor: '#ffffff', // text/default (dark)
  textMutedColor: '#a3a3a3', // neutral/n400
  textInverseColor: '#0a0a0a',
  barBg: '#0a0a0a',
  barTextColor: '#a3a3a3',
  barHoverColor: '#ffffff',
  barSelectedColor: '#89adf7',
  inputBg: '#0a0a0a',
  inputBorder: '#393939',
  inputTextColor: '#ffffff',
  buttonBg: '#393939',
  buttonBorder: '#393939',
  booleanBg: '#393939',
  booleanSelectedBg: '#0a0a0a',
});

// L'interface suit le réglage clair / sombre de l'ordinateur (comme le favicon).
const prefereSombre = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

addons.setConfig({ theme: prefereSombre ? sombre : clair });

// Titre de l'onglet du navigateur : Storybook écrit toujours « … ⋅ Storybook ».
// On remplace ce mot par le nom du design system à chaque changement de page.
const NOM_ONGLET = 'Noelse Design System';
const renommerOnglet = () => {
  const titre = document.title.replace(/Storybook$/, NOM_ONGLET);
  if (titre !== document.title) document.title = titre;
};
new MutationObserver(renommerOnglet).observe(document.head, { subtree: true, childList: true, characterData: true });
renommerOnglet();
