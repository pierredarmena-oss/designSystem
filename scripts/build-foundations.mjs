// Écrit les pages Foundations de Storybook (src/foundations/*.mdx)
// à partir de tokens/tokens.json. Lancé par scripts/build-tokens.mjs.
// Ne modifie pas les .mdx à la main : ils sont recréés à chaque fois.
// Les valeurs sont écrites en clair dans les pages : une IA qui lit la doc
// (MCP Storybook) voit donc les vrais noms et valeurs des tokens.
import { writeFileSync } from 'node:fs';
import { cssName, shadowName, shadowCss } from './tokens-lib.mjs';

const OUT = 'src/foundations';

// Une phrase d'usage par famille de couleurs sémantiques (propositions à valider).
// Une famille ajoutée dans Figma s'affiche sans phrase.
const USAGE = {
  text: 'Text and icons placed on a background. Start with `text/default`; use `subtle` for secondary information and `disabled` for unavailable content.',
  bg: 'Surfaces: screen backgrounds, cards and containers. `bg/default` is the page, `bg/subtle` sets a zone apart.',
  action: 'Fills of interactive elements (buttons, toggles, selected states). Do not use them for plain text.',
  feedback: 'Status of a message or an operation: success, warning or error. Always pair the color with a text or an icon.',
  border: 'Outlines and dividers: inputs, cards, separators.',
  elevation: 'Halo around raised elements, depending on the account type (pro or particular). Transparent in light mode, visible in dark mode.',
};

// Tous les tokens d'une collection, dans l'ordre du fichier.
function list(tokens, collection) {
  const out = [];
  const walk = (node, path) => {
    if (!node || typeof node !== 'object') return;
    if ('$value' in node) {
      out.push({ collection, path, name: path.join('/'), value: node.$value, modes: node.$extensions?.mode ?? {}, description: node.$description ?? '' });
      return;
    }
    for (const [k, child] of Object.entries(node)) if (!k.startsWith('$')) walk(child, [...path, k]);
  };
  walk(tokens[collection], []);
  return out;
}

const groupBy = (items) => {
  const map = new Map();
  for (const t of items) map.set(t.path[0], [...(map.get(t.path[0]) ?? []), t]);
  return [...map];
};

const px = (v) => (typeof v === 'number' ? `${v}px` : v && typeof v === 'object' && 'value' in v ? `${v.value}${v.unit ?? 'px'}` : String(v));
const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');

const header = (title, intro, imports) => `{/* Fichier généré par scripts/build-foundations.mjs depuis tokens/tokens.json. Ne pas modifier à la main. */}
import { Meta } from '@storybook/addon-docs/blocks';
import { ${imports} } from './blocks';

<Meta title="Foundations/${title}" />

# ${title}

${intro}
`;

export function buildFoundations(tokens) {
  // "{Primitives colors.neutral.n950}" -> le token visé
  const aliasOf = (value) => {
    const m = typeof value === 'string' && value.match(/^\{(.+)\}$/);
    if (!m) return null;
    const [col, ...path] = m[1].split('.');
    return list(tokens, col).find((t) => t.path.join('.') === path.join('.')) ?? null;
  };
  const resolve = (value) => {
    let v = value;
    for (let i = 0; i < 10; i++) {
      const target = aliasOf(v);
      if (!target) return v;
      v = target.value;
    }
    return v;
  };
  const colorCell = (value) => {
    const hex = resolve(value);
    const alias = aliasOf(value);
    return `<Color value="${hex}" /> \`${hex}\`${alias ? `<br/>${alias.name}` : ''}`;
  };

  /* Colors */
  let md = header(
    'Colors',
    'Generated from the Figma variables (`tokens/tokens.json`): every Figma push updates this page.\n\nUse **semantic** tokens in components: they switch automatically between light and dark mode. **Primitives** are the raw palette that semantic tokens point to; components should not use them directly.',
    'Color, Proposal',
  );
  md += '\n## Semantic colors\n\nEach row gives the Figma name, the CSS variable, and the value in light and dark mode with the primitive it points to.\n';
  for (const [family, items] of groupBy(list(tokens, 'Semantic colors'))) {
    md += `\n### ${family}\n\n`;
    if (USAGE[family]) md += `<Proposal /> ${USAGE[family]}\n\n`;
    md += '| Token | CSS variable | Light | Dark |\n| --- | --- | --- | --- |\n';
    for (const t of items) {
      const name = `**${cell(t.name)}**${t.description ? `<br/>${cell(t.description)}` : ''}`;
      md += `| ${name} | \`${cssName('Semantic colors', t.path)}\` | ${colorCell(t.modes.Light ?? t.value)} | ${colorCell(t.modes.Dark ?? t.value)} |\n`;
    }
  }
  md += '\n## Primitive colors\n';
  for (const [family, items] of groupBy(list(tokens, 'Primitives colors'))) {
    md += `\n### ${family}\n\n| Token | CSS variable | Value |\n| --- | --- | --- |\n`;
    for (const t of items) md += `| **${cell(t.name)}** | \`${cssName('Primitives colors', t.path)}\` | ${colorCell(t.value)} |\n`;
  }
  writeFileSync(`${OUT}/Colors.mdx`, md);

  /* Typography */
  const semanticType = list(tokens, 'Semantic type');
  md = header(
    'Typography',
    'Generated from the Figma text styles (`tokens/tokens.json`). One font, **Quicksand**, in medium (500) and bold (700).\n\nText styles are not CSS variables yet: the CSS column gives the properties to apply.',
    'Sample',
  );
  md += '\n| Style | Sample | Size / line height | Weight | CSS |\n| --- | --- | --- | --- | --- |\n';
  for (const t of list(tokens, 'Typography-styles')) {
    const v = t.value;
    const sem = semanticType.find((s) => s.name === t.name);
    const upper = sem?.modes.transform === 'uppercase';
    const size = px(v.fontSize);
    const lh = px(v.lineHeight);
    const weight = v.fontWeight === 700 ? 'bold' : v.fontWeight === 500 ? 'medium' : v.fontWeight;
    const name = `**${cell(t.name)}**${sem?.description ? `<br/>${cell(sem.description)}` : ''}`;
    const css = `\`font: ${v.fontWeight} ${size}/${lh} var(--font-family);\`${upper ? ' `text-transform: uppercase;`' : ''}`;
    md += `| ${name} | <Sample family="${v.fontFamily}" weight={${v.fontWeight}} size="${size}" lineHeight="${lh}"${upper ? ' uppercase' : ''} /> | ${size} / ${lh} | ${weight}${upper ? ', uppercase' : ''} | ${css} |\n`;
  }
  writeFileSync(`${OUT}/Typography.mdx`, md);

  /* Spacing */
  md = header(
    'Spacing',
    'Generated from the Figma variables (`tokens/tokens.json`). A 4px scale: the token name times 4 gives the value. Use it for paddings, gaps and margins.',
    'Bar',
  );
  md += '\n| Token | CSS variable | Value | Preview |\n| --- | --- | --- | --- |\n';
  for (const t of list(tokens, 'Spacing')) md += `| **${cell(t.name)}** | \`${cssName('Spacing', t.path)}\` | ${px(resolve(t.value))} | <Bar size="${px(resolve(t.value))}" /> |\n`;
  writeFileSync(`${OUT}/Spacing.mdx`, md);

  /* Radius */
  md = header(
    'Radius',
    'Generated from the Figma variables (`tokens/tokens.json`). Each radius points to a spacing token. Use `full` for pills and circles.',
    'Corner',
  );
  md += '\n| Token | CSS variable | Value | Preview |\n| --- | --- | --- | --- |\n';
  for (const t of list(tokens, 'Border radius')) {
    const alias = aliasOf(t.value);
    const value = px(resolve(t.value));
    md += `| **${cell(t.name)}** | \`${cssName('Border radius', t.path)}\` | ${value}${alias ? ` (= ${alias.collection} ${alias.name})` : ''} | <Corner radius="${value}" /> |\n`;
  }
  writeFileSync(`${OUT}/Radius.mdx`, md);

  /* Shadow */
  md = header(
    'Shadow',
    'Generated from the Figma effect styles (`tokens/tokens.json`). Shadows are the same in light and dark mode.',
    'Shadow',
  );
  md += '\n| Token | CSS variable | Value | Preview |\n| --- | --- | --- | --- |\n';
  for (const [name, node] of Object.entries(tokens['Effect-styles']?.shadow ?? {})) {
    if (node?.$type !== 'shadow') continue;
    const css = shadowCss(node.$value);
    md += `| **shadow/${cell(name)}** | \`${shadowName([name])}\` | \`${css}\` | <Shadow value="${css}" /> |\n`;
  }
  writeFileSync(`${OUT}/Shadow.mdx`, md);

  return 5;
}
