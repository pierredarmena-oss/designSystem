// Transforme l'export Figma (tokens/tokens.json, plugin TokensBruecke)
// en variables CSS (src/tokens.css), puis écrit les pages Foundations
// de Storybook (src/foundations/*.mdx). Lancé tout seul avant Storybook.
// Ne modifie pas src/tokens.css à la main : il est recréé à chaque fois.
import { readFileSync, writeFileSync } from 'node:fs';
import { PREFIXES, cssName, shadowName, shadowCss } from './tokens-lib.mjs';
import { buildFoundations } from './build-foundations.mjs';

const DARK_MODE = 'Dark';

const tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const manual = readFileSync('tokens/manual.css', 'utf8');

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

// Ombres : styles d'effet Figma (pas des variables, donc pas de mode sombre).
const shadows = { title: 'Effect styles', light: [], dark: [] };
for (const [name, node] of Object.entries(tokens['Effect-styles']?.shadow ?? {}))
  if (node?.$type === 'shadow') shadows.light.push(`  ${shadowName([name])}: ${shadowCss(node.$value)};`);
if (shadows.light.length) sections.push(shadows);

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

const pages = buildFoundations(tokens);
console.log(`Pages Foundations générées (${pages} pages dans src/foundations).`);
