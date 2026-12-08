/**
 * TEST IA (2026-12-08) : écran généré par Claude en lisant UNIQUEMENT la doc
 * exposée par le connecteur Storybook MCP (docs-list / docs-show), sans lire
 * le code des composants. Chaque « DEVINÉ » ci-dessous = une info que la doc
 * ne donnait pas. Le bilan complet est dans la description de la PR.
 */
import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../components/Button/Button';
import { TextField } from '../../components/TextField/TextField';

// DEVINÉ : aucun gabarit de page dans la doc (marges écran, largeur max,
// alignement vertical). Seul indice : Button fullWidth s'arrête à 448px sur web.
const screen: CSSProperties = {
  boxSizing: 'border-box',
  minHeight: '100vh',
  maxWidth: 448,
  margin: '0 auto',
  padding: 'var(--space-6)', // DEVINÉ : marge écran 24px
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-8)', // DEVINÉ : 32px entre titre, formulaire et actions
  background: 'var(--color-bg-default)',
};

// DEVINÉ : pas de composant Titre / Texte. La typo n'existe pas en variables
// CSS, donc on recopie les valeurs de « title/xl » et « body/md » à la main.
const title: CSSProperties = {
  margin: 0,
  font: '700 24px/32px var(--font-family)',
  color: 'var(--color-text-default)',
};
const subtitle: CSSProperties = {
  margin: 'var(--space-2) 0 0', // DEVINÉ : 8px entre titre et sous-titre
  font: '500 16px/24px var(--font-family)',
  color: 'var(--color-text-subtle)',
};

// Écart entre champs : 16px, repris de la story TextField « In context »
// (écrit en dur « gap: 16 », pas en token).
const fields: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' };

// Doc Button « Primary + Text below » : colonne centrée. DEVINÉ : l'écart (8px).
const actions: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--space-2)',
  marginTop: 'auto', // DEVINÉ : actions collées en bas sur mobile
};

type Args = { emailError?: string; passwordError?: string; loading?: boolean };

function LoginScreen({ emailError, passwordError, loading }: Args) {
  return (
    <form style={screen} onSubmit={(e) => e.preventDefault()} noValidate>
      {/* DEVINÉ : pas de logo dans la doc (02 Assets est vide côté MCP). */}
      <header>
        <h1 style={title}>Connexion</h1>
        {/* DEVINÉ : langue et ton. La doc est en anglais, les stories en français. */}
        <p style={subtitle}>Content de vous revoir.</p>
      </header>

      <div style={fields}>
        {/* type / autoComplete / defaultValue : pas dans les Props de la doc,
            seulement cités dans « Screen readers » et la story In context. */}
        <TextField label="Email" type="email" autoComplete="email" required error={emailError} />
        {/* DEVINÉ : pas d'icône « œil » pour afficher le mot de passe :
            la doc ne liste pas les icônes disponibles. */}
        <TextField
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          required
          error={passwordError}
        />
        <div>
          {/* Doc Button : un lien qui navigue = hyperlink. DEVINÉ : alignement. */}
          <Button label="Mot de passe oublié ?" style="hyperlink" />
        </div>
      </div>

      <div style={actions}>
        <Button label="Se connecter" fullWidth loading={loading} />
        <Button label="Créer un compte" style="text" />
      </div>
    </form>
  );
}

const meta = {
  title: '05 Layout/Test IA : écran de connexion',
  component: LoginScreen,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          "Écran généré par une IA à partir de la seule doc Storybook (MCP). Sert à repérer ce qu'il manque dans la doc.",
      },
    },
  },
} satisfies Meta<typeof LoginScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** DEVINÉ : l'erreur « identifiants incorrects » n'a pas de composant (pas de
 *  bannière ; Notif dit « pas pour un message » et renvoie vers un Toast qui
 *  n'existe pas). On la met donc sous le champ mot de passe. */
export const WrongPassword: Story = {
  name: 'Erreur : mot de passe incorrect',
  args: { passwordError: 'Email ou mot de passe incorrect. Réessayez.' },
};

export const Loading: Story = {
  name: 'Connexion en cours',
  args: { loading: true },
};
