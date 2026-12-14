import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { CardSelect } from './CardSelect';

const meta = {
  title: '04 Molecule/CardSelect',
  parameters: { docs: { description: { component: 'A white card that opens a short list to pick one choice.' } } },
  component: CardSelect,
  args: { options: ['Compte principal', 'Compte projet', 'Compte agrégé', 'Compte TPE'], value: 'Compte principal', ariaLabel: 'Compte' },
  render: function Render(args) {
    const [, update] = useArgs();
    return <CardSelect {...args} onChange={(value) => update({ value })} />;
  },
  decorators: [(Story) => <div style={{ width: 240, minHeight: 300 }}><Story /></div>],
} satisfies Meta<typeof CardSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { open: true } };
export const Empty: Story = { name: 'Nothing selected', args: { value: undefined, placeholder: 'Choisir un compte' } };
export const Disabled: Story = { name: 'Inactive', args: { disabled: true } };
