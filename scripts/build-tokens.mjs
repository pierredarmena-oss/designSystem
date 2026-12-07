// Transforme l'export Figma (tokens/tokens.json, plugin TokensBruecke)
// en variables CSS (src/tokens.css). Lancé tout seul avant Storybook.
// Ne modifie pas src/tokens.css à la main : il est recréé à chaque fois.
import { readFileSync, writeFileSync } from 'node:fs';

// Collection Figma -> début du nom de la variable CSS.
// Une collection absente de cette liste est ignorée (ex. Text string).
const PREFIXES = {
  'Primitives colors': 'color',
  'Semantic colors': 'color',
  Spacing: 'space',
  'Border radius': 'radius',
};
const DARK_MODE = 'Dark';

const tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const manual = readFileSync('tokens/manual.css', 'utf8');

// "pro account" ou "cardPro" -> "pro-account", "card-pro"
const kebab = (s) =>
  String(s)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_/]+/g, '-')
    .toLowerCase();

const cssName = (collection, path) =>
  `--${[PREFIXES[collection], ...path].map(kebab).join('-')}`;

// "{Primitives colors.neutral.n950}" -> "var(--color-neutral-n950)"
function toCss(value) {
  if (typeof value === 'string') {
    const alias = value.match(/^\{(.+)\}$/);
    if (!alias) return value;
    const [collection, ...path] = alias[1].split('.');
    if (!PREFIXES[collection]) throw new Error(`Alias vers une collection inconnue : ${value}`);
    return `var(${cssName(collection, path)})`;
  }
  if (typeof value === 'number') return `${value}px`;
  if (value && typeof value === 'object' && 'value' in value) return `${value.value}${value.unit ?? 'px'}`;
  throw new Error(`Valeur non prise en charge : ${JSON.stringify(value)}`);
}

const sections = []; // { title, light: [], dark: [] }
for (const [collection, group] of Object.entries(tokens)) {
  if (!PREFIXES[collection]) continue;
  const section = { title: collection, light: [], dark: [] };
  const walk = (node, path) => {
    if (node && typeof node === 'object' && '$value' in node) {
      const name = cssName(collection, path);
      const value = toCss(node.$value);
      section.light.push(`  ${name}: ${value};`);
      const dark = node.$extensions?.mode?.[DARK_MODE];
      if (dark !== undefined && toCss(dark) !== value) section.dark.push(`  ${name}: ${toCss(dark)};`);
      return;
    }
    for (const [key, child] of Object.entries(node)) if (!key.startsWith('$')) walk(child, [...path, key]);
  };
  walk(group, []);
  sections.push(section);
}

const block = (key) =>
  sections
    .filter((s) => s[key].length)
    .map((s) => `  /* ${s.title} */\n${s[key].join('\n')}`)
    .join('\n\n');

const css = `/* Fichier généré par scripts/build-tokens.mjs à partir de tokens/tokens.json
   (export des variables Figma). Ne pas modifier à la main. */
:root {
${block('light')}
}

/* Thème sombre : seules les valeurs qui changent */
[data-theme='dark'] {
${block('dark')}
}

${manual}`;

writeFileSync('src/tokens.css', css);
console.log(`src/tokens.css généré (${sections.length} collections).`);
