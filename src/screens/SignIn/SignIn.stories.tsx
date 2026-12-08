import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { OnboardingScreen, PhoneScreen, SignInFlow } from './SignIn';

// Reproduction du parcours SignIn du fichier Figma "👍 (1) SignIn" (section 16917:1676).
// Écrans iPhone (390 × 844) : affichés en light seulement, car la barre d'état et le clavier iOS
// sont des maquettes claires.
const meta = {
  title: '05 Layout/SignIn',
  component: SignInFlow,
  globals: { theme: 'light' },
  parameters: {
    layout: 'centered',
    chromatic: { modes: { light: { theme: 'light' } } },
    docs: {
      description: {
        component:
          "Parcours de connexion reproduit depuis Figma : Onboarding → saisie du numéro de téléphone. " +
          "Les écrans utilisent les composants Button et TextField du design system ; la barre d'état, le clavier iOS, " +
          'les onglets Particulier/Professionnel et le bouton pays sont des pièces locales à ce parcours.',
      },
    },
  },
  args: { onSubmit: fn(), onSignUp: fn(), onSupport: fn(), onFaq: fn() },
} satisfies Meta<typeof SignInFlow>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le parcours complet : « Connexion » ouvre la saisie, la flèche revient en arrière. */
export const Parcours: Story = {
  name: 'Parcours (interactif)',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Connexion' }));
    const field = canvas.getByLabelText('Téléphone');
    await userEvent.type(field, '0613880165');
    await expect(field).toHaveValue('06 13 88 01 65');
    await userEvent.click(canvas.getByRole('button', { name: 'Se connecter' }));
    await expect(args.onSubmit).toHaveBeenCalledWith('0613880165');
  },
};

/** Écran 1 de Figma (16917:1324). */
export const Onboarding: Story = {
  name: '1 · Onboarding',
  render: () => <OnboardingScreen />,
};

/** Écran 2 de Figma (16917:1346) : champ vide, bouton « Se connecter » désactivé. */
export const SaisieVide: Story = {
  name: '2 · Téléphone vide',
  render: (args) => <PhoneScreen onSubmit={args.onSubmit} />,
};

/** Écran 3 de Figma (16917:1419) : numéro valide, bouton « Se connecter » actif. */
export const SaisieRemplie: Story = {
  name: '3 · Téléphone rempli',
  render: (args) => <PhoneScreen defaultPhone="0613880165" onSubmit={args.onSubmit} />,
};
