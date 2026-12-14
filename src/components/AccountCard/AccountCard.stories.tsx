import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { AccountCard } from './AccountCard';

const meta = {
  title: '04 Molecule/AccountCard',
  parameters: { docs: { description: { component: 'An account in the accounts list: logo, name, offer and balance; the main account can unfold its sub-accounts.' } } },
  component: AccountCard,
  args: { type: 'main', pro: false, name: 'Compte principal', detail: 'Particulier', amount: '600,00 €', disabled: false },
  decorators: [(Story) => <div style={{ width: 370 }}><Story /></div>],
} satisfies Meta<typeof AccountCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Main' };
export const Pro: Story = { args: { pro: true, detail: 'Professionnel' } };
export const Registered: Story = { name: 'Main (Découverte)', args: { type: 'mainRegistered', detail: 'Découverte' } };
export const Project: Story = { args: { type: 'project', name: 'Compte projet', detail: 'Vacances 🏝️' } };
export const ProjectPro: Story = { name: 'Project (pro)', args: { type: 'project', pro: true, name: 'Compte projet', detail: 'Provision URSSAF' } };
export const Limited: Story = { args: { type: 'limited', limitLabel: 'Limité' } };
export const Pos: Story = { name: 'POS (TPE)', args: { type: 'pos', pro: true, name: 'Compte TPE', detail: 'Caisse centrale' } };
export const PosVirtual: Story = { name: 'POS virtual', args: { type: 'posVirtual', pro: true, name: 'Compte TPE virtuel', detail: 'Encaissement carte' } };
export const Online: Story = { args: { type: 'online', pro: true, name: 'Compte paiement en ligne', detail: 'Caisse centrale' } };
export const Agreg: Story = { name: 'Aggregated (other bank)', args: { type: 'agreg', name: 'Compte agrégé', detail: 'Cpt. Dépôt Part.' } };
export const Disabled: Story = { args: { disabled: true } };
export const ListOpen: Story = {
  name: 'List open',
  args: {
    open: true,
    amount: '1 000,00 €',
    subAccounts: [
      { type: 'project', name: 'Compte projet', detail: 'Vacances 🏝️', amount: '200,00 €' },
      { type: 'agreg', name: 'Compte agrégé', detail: 'Cpt. Dépôt Part.', amount: '200,00 €' },
    ],
  },
  render: function Render(args) {
    const [{ open }, update] = useArgs();
    return <AccountCard {...args} onToggle={() => update({ open: !open })} />;
  },
};
