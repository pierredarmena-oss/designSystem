// Page « Catalog » : la liste de tous les composants du design system.
//
// Rien à mettre à jour à la main : ce fichier va chercher tout seul chaque
// src/components/<Nom>/<Nom>.stories.tsx. Pour chaque composant, il prend :
//   - le nom et la section, dans le `title` de la story ('03 Atoms/Chip')
//   - l'aperçu, en affichant la story `Default`
//   - la phrase de description, dans `parameters.docs.description.component`
import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { addons } from 'storybook/preview-api';
import '../tokens.css';
import './catalog.css';

type StoryLike = { args?: Record<string, unknown>; render?: (args: Record<string, unknown>, ctx: unknown) => ReactNode };
type MetaLike = StoryLike & {
  title: string;
  component?: ComponentType<Record<string, unknown>>;
  parameters?: { docs?: { description?: { component?: string } } };
};
type StoriesFile = { default: MetaLike } & Record<string, unknown>;

// Vite lit tous les fichiers de stories des composants au moment de la construction.
const files = import.meta.glob<StoriesFile>('../components/*/*.stories.tsx', { eager: true });

type Entry = { name: string; section: string; description: string; docsId: string; preview: ReactNode };

// Même règle que Storybook pour fabriquer l'adresse d'une page : '03 Atoms/Chip' → '03-atoms-chip'
const toId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function renderDefault(file: StoriesFile): ReactNode {
  const meta = file.default;
  const story = (file.Default ?? {}) as StoryLike;
  const args = { ...meta.args, ...story.args };
  const render = story.render ?? meta.render;
  if (render) {
    // Une story « contrôlée » utilise useArgs, qui ne marche que dans Storybook :
    // dans ce cas on affiche simplement le composant avec ses args.
    try { return render(args, { args }); } catch { /* repli ci-dessous */ }
  }
  const Component = meta.component;
  return Component ? <Component {...args} /> : null;
}

const entries: Entry[] = Object.values(files)
  .filter((file) => file.default?.title)
  .map((file) => {
    const { title, parameters } = file.default;
    const parts = title.split('/');
    return {
      name: parts[parts.length - 1],
      section: parts.slice(0, -1).join(' / '),
      description: parameters?.docs?.description?.component ?? '',
      docsId: `${toId(title)}--docs`,
      preview: renderDefault(file),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// Suit le bouton Light / Dark de la barre d'outils de Storybook.
function useTheme(): 'light' | 'dark' {
  const read = (payload: unknown) => {
    const globals = (payload as { globals?: { theme?: string } } | undefined)?.globals;
    return globals?.theme === 'dark' ? 'dark' : 'light';
  };
  const channel = addons.getChannel();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const last = channel.last('globalsUpdated') ?? channel.last('setGlobals');
    return read(Array.isArray(last) ? last[0] : last);
  });
  useEffect(() => {
    const onChange = (payload: unknown) => setTheme(read(payload));
    channel.on('globalsUpdated', onChange);
    return () => channel.off('globalsUpdated', onChange);
  }, [channel]);
  return theme;
}

export function Catalog() {
  const [query, setQuery] = useState('');
  const theme = useTheme();
  const q = query.trim().toLowerCase();
  const visible = entries.filter((e) => e.name.toLowerCase().includes(q));

  return (
    <div className="ct sb-unstyled" data-theme={theme}>
      <label className="ct-search">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder="Search by component name…"
          aria-label="Search by component name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      {visible.length === 0 ? (
        <p className="ct-empty">No component matches “{query}”.</p>
      ) : (
        <ul className="ct-grid">
          {visible.map((e) => (
            <li key={e.docsId} className="ct-card">
              {/* L'aperçu est le vrai composant : on peut le survoler, cliquer, taper dedans. */}
              <div className="ct-preview">
                {e.preview}
              </div>
              <a className="ct-name" href={`./?path=/docs/${e.docsId}`} target="_top">
                {e.name}
              </a>
              {e.section && <span className="ct-section">{e.section}</span>}
              {e.description && <p className="ct-description">{e.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
