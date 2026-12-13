import type { Meta, StoryObj } from '@storybook/react-vite';
import { PanelAccount } from './PanelAccount';

const meta = {
  title: '04 Molecule/PanelAccount',
  parameters: { docs: { description: { component: 'The big account card on top of the home screen: balance, name and the main actions.' } } },
  component: PanelAccount,
  args: { type: 'main', pro: false, amount: '440,20 €', name: 'Compte principal', mention: 'Particulier', onMore: () => {} },
  argTypes: { actions: { control: false } },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof PanelAccount>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Main' };
export const Pro: Story = { args: { pro: true, mention: 'Professionnel' } };
export const Registered: Story = { name: 'Main (Découverte, locked)', args: { type: 'mainRegistered', amount: '0,00 €', mention: 'Découverte' } };
export const Limited: Story = { args: { type: 'limited' } };
export const Project: Story = { args: { type: 'project', name: 'Compte projet', mention: 'Vacances 🏝️' } };
export const ProjectPro: Story = { name: 'Project (pro)', args: { type: 'project', pro: true, name: 'Compte projet', mention: 'Provision URSSAF' } };
export const PosVirtual: Story = { name: 'POS virtual (pro)', args: { type: 'posVirtual', pro: true, name: 'Compte SmartPOS', mention: 'Le Fil du Vin' } };
export const Pos: Story = { name: 'POS (pro)', args: { type: 'pos', pro: true, name: 'Compte TPE', mention: 'Le Fil du Vin' } };
export const Agreg: Story = { name: 'Aggregated', args: { type: 'agreg', name: 'Compte agrégé', mention: 'Cpt. Dépôt Part.' } };
export const All: Story = { name: 'All accounts', args: { type: 'all', name: '12 comptes', onMore: undefined } };
