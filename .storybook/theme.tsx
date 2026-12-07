// Sélecteur Light / Dark / Côte à côte dans la barre d'outils de Storybook.
// Le thème sombre vient de src/tokens.css : il suffit de poser data-theme="dark"
// sur un élément pour que tous les tokens sémantiques en dessous passent en dark.
import type { Decorator, Preview } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import '../src/tokens.css';

export const themeGlobalType: NonNullable<Preview['globalTypes']>[string] = {
  description: 'Thème des composants',
  toolbar: {
    title: 'Thème',
    icon: 'mirror',
    items: [
      { value: 'light', title: 'Light', icon: 'sun' },
      { value: 'dark', title: 'Dark', icon: 'moon' },
      { value: 'side-by-side', title: 'Côte à côte', icon: 'sidebyside' },
    ],
    dynamicTitle: true,
  },
};

// Un panneau = un fond bg/default + le texte text/default du thème choisi.
function Panel({ theme, fill, children }: { theme: 'light' | 'dark'; fill: boolean; children: ReactNode }) {
  const style: CSSProperties = {
    background: 'var(--color-bg-default)',
    color: 'var(--color-text-default)',
    padding: '1rem',
    boxSizing: 'border-box',
    flex: 1,
    minWidth: 0,
    display: fill ? 'flex' : 'block',
    alignItems: 'center',
    justifyContent: 'center',
  };
  return (
    <div data-theme={theme} style={style}>
      {children}
    </div>
  );
}

export const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme as string) ?? 'light';
  const inDocs = context.viewMode === 'docs';

  // Vue Canvas : le fond de toute la page suit le thème.
  if (!inDocs) {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    document.body.style.background = 'var(--color-bg-default)';
  }

  if (theme === 'side-by-side') {
    // En Canvas, les deux moitiés remplissent la fenêtre ; dans Docs, simple rangée.
    const row: CSSProperties = inDocs
      ? { display: 'flex', margin: '-1rem' }
      : { display: 'flex', position: 'fixed', inset: 0, overflow: 'auto' };
    return (
      <div style={row}>
        <Panel theme="light" fill={!inDocs}><Story /></Panel>
        <Panel theme="dark" fill={!inDocs}><Story /></Panel>
      </div>
    );
  }

  // Dans Docs, chaque exemple garde son propre fond, la page reste claire et lisible.
  if (inDocs) {
    return (
      <div data-theme={theme} style={{ background: 'var(--color-bg-default)', margin: '-1rem', padding: '1rem' }}>
        <Story />
      </div>
    );
  }
  return <Story />;
};
