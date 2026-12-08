# Figma → Storybook: component guide

How to move a design system component from Figma to Storybook, fast. Written from the Chip (PRs #5–#10). Give this file to Claude with a new component.

---

## 1. What Pierre provides

| Input | Example |
|---|---|
| Figma link to the **component set** (all variants) | `…/Design-system?node-id=5873-6893` |
| 1–3 Figma links to **real screens or cards** using it | CardAdvance, CardDelivery, a full screen |
| The **spec** `.md` (optional but useful) | `specs/chip.md` |
| One line on **how it is used** in the product | "Mostly to highlight a price or a marketing benefit" |

One message is enough: *"New component: [name]. Figma: [link]. In context: [links]. Spec attached."*

---

## 2. What Claude does

### Read Figma first (source of truth)
- Read the component set with the Figma connector: variants, sizes, paddings, fonts, tokens.
- **Figma wins over the spec** when they disagree. List each disagreement for Pierre.
- Check names vs reality (e.g. Chip `Size=Md` is the *small* one).
- In the context screens, check each use is a real **instance**. Flag detached copies or one-off styles, don't silently copy them.

### Build the component
- One folder per component, named exactly like in Figma: `src/components/Name/` with `Name.tsx`, `Name.css`, `Name.stories.tsx`, `Name.mdx` (and `assets/` for context images). Shared icons go in `src/icons/`.
- **Prop names and values match Figma properties** (`status: blue | green…`, not `variant`). Use readable size names (`small | big`).
- Styles use **tokens only** from `src/tokens.css` (`var(--color-…)`, `var(--space-…)`, `var(--radius-…)`). No hex or px copied by hand, except font size/line height where no token exists.
- Add a short JSDoc comment on each prop: it becomes the description in Storybook.
- Do not change existing props or remove options without asking Pierre.

### Stories
- **Sidebar title = Figma page.** The `title` in `Name.stories.tsx` starts with the Figma DS page the component lives on, spelled exactly like the page: `'03 Atoms/Button'`, `'04 Molecule/TextField'`, `'05 Layout/…'` (`02 Assets` for icons, `01 Foundations` is generated). Check the page in Figma, don't guess from the size of the component. The sidebar order is set in `.storybook/main.ts` (`storySorts`).
- `Default`: the Figma default variant. Its controls drive the docs page, and it is the preview shown on the **Catalog** page.
- **Catalog description**: in the `meta`, add `parameters: { docs: { description: { component: 'One sentence.' } } }`. It is the line shown under the component's name on the Catalog page. Nothing else to do: the Catalog lists every `src/components/*/*.stories.tsx` by itself.
- One story **per variant value** (each color, each size), so they show in the sidebar.
- `AllVariants`: a labelled grid of every combination.
- `In context: …`: one per Figma screen, rebuilt with the real component and tokens.
- Controls: only props that exist in Figma. Hide code-only props with `table: { disable: true }`, and restrict `options` to Figma values. No stray boolean.

### Docs page (MDX), in this order (English, short)
1. Title, status, Figma link, one-sentence description
2. The component (`<Canvas of={Default} />`)
3. Variants (grid, then one line per variant)
4. Usage: when to use / when not to use
5. In context (one placement sentence per example)
6. Do / Don't
7. Accessibility
8. Tokens (names only, no values)
9. Properties (`<Controls of={Default} />`)

No history ("fixed on…"), no computed values, no notes about the past.

### Check before the PR
- `npx tsc -b` and `npm run build-storybook` pass.
- Screenshot the docs page and each In context story, compare with Figma.

---

## 3. Workflow

1. Claude works on a branch and opens a **PR** (title and description in French for Pierre).
2. Chromatic comments the **PR Storybook link** a few minutes later. Claude sends it to Pierre.
3. Pierre reviews, then clicks **Merge pull request** (a pending Chromatic "UI Tests" does not block it).
4. After merge, the **main link** updates by itself: `https://main--6b12e620f143ddd1d54475b8.chromatic.com`

> A PR link is **frozen**: it always shows that PR. To see the latest version, use the main link.

---

## 4. Known pitfalls

| Pitfall | Fix |
|---|---|
| Markdown tables show as raw text in MDX | `remark-gfm` is set in `.storybook/main.ts` |
| Autodocs and MDX page conflict | No `autodocs` tag when a `.mdx` page exists |
| Quicksand not rendered | Loaded in `.storybook/preview-head.html` |
| Removing stories hides variants from the sidebar | Keep one story per variant |
| Code-only prop shows as a "boolean" control | Hide it with `table: { disable: true }` |
| Component lands in the wrong sidebar section | Its `title` must start with the Figma page name (`03 Atoms/…`, `04 Molecule/…`) |
| Renaming a `title` | Chromatic sees new stories and resets their baselines: accept them once on the PR |
| Figma size names are inverted | Map them explicitly and say so in the prop JSDoc |
| Detached copies in Figma screens | Flag to Pierre, build with the real component |
| Figma assets can't be downloaded from Claude's cloud | Use Figma screenshots (PNG) for icons and illustrations |
| Looking at an old PR link | Use the main link |

---

## 5. Pierre's review checklist

- [ ] The sidebar shows **Default**, every variant and the In context stories
- [ ] The component at the top of the page matches Figma
- [ ] Controls only show Figma properties, with Figma values
- [ ] Every color and size in Figma is in the Variants grid
- [ ] In context examples look like the Figma screens
- [ ] Usage, Do / Don't and Accessibility read right
- [ ] Claude's list of Figma ⇄ spec differences is answered
- [ ] Merge the PR, then check the main link
