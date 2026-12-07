// Règles partagées entre scripts/build-tokens.mjs (qui écrit src/tokens.css)
// et les pages Foundations de Storybook (qui affichent les tokens).
// Les deux lisent donc les noms de variables CSS au même endroit.

// Collection Figma -> début du nom de la variable CSS.
// Une collection absente de cette liste est ignorée (ex. Text string).
export const PREFIXES = {
  'Primitives colors': 'color',
  'Semantic colors': 'color',
  Spacing: 'space',
  'Border radius': 'radius',
};

// "pro account" ou "cardPro" -> "pro-account", "card-pro"
export const kebab = (s) =>
  String(s)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_/]+/g, '-')
    .toLowerCase();

// ("Semantic colors", ["text", "default"]) -> "--color-text-default"
export const cssName = (collection, path) =>
  `--${[PREFIXES[collection], ...path].map(kebab).join('-')}`;

// Styles d'effet Figma (Effect-styles › shadow › md) -> "--shadow-md"
export const shadowName = (path) => `--shadow-${path.map(kebab).join('-')}`;

// Valeur DTCG d'une ombre (liste de calques) -> "0px 2px 6px 1px #0000001f"
export const shadowCss = (layers) =>
  [].concat(layers)
    .map((l) => {
      const px = (d) => (typeof d === 'object' ? `${d.value}${d.unit ?? 'px'}` : `${d}px`);
      return `${l.inset ? 'inset ' : ''}${px(l.offsetX)} ${px(l.offsetY)} ${px(l.blur)} ${px(l.spread)} ${l.color}`;
    })
    .join(', ');
