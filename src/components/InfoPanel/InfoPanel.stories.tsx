import type { Meta, StoryObj } from '@storybook/react-vite';
import { InfoPanel } from './InfoPanel';

const meta = {
  title: '04 Molecule/InfoPanel',
  parameters: { docs: { description: { component: 'A soft grey box with a short piece of reassuring or useful information.' } } },
  component: InfoPanel,
  args: { children: 'Recevez chez vous votre carte physique gratuite Noelse !' },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
} satisfies Meta<typeof InfoPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongText: Story = { name: 'Several lines', args: { children: '🔒 Les numéros de carte sont sécurisés conformément aux exigences de la norme mondiale PCI DSS' } };
