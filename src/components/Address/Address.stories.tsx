import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Address } from './Address';

const meta = {
  title: '04 Molecule/Address',
  parameters: { docs: { description: { component: 'A titled address field, used when the user gives a delivery or home address.' } } },
  component: Address,
  args: { value: '' },
  render: function Render(args) {
    const [, update] = useArgs();
    return <Address {...args} onChange={(value) => update({ value })} />;
  },
  decorators: [(Story) => <div style={{ width: 362 }}><Story /></div>],
} satisfies Meta<typeof Address>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Empty' };
export const Filled: Story = { args: { value: '12 rue de la Paix, 75002 Paris' } };
export const WithError: Story = { name: 'Error', args: { value: '12', error: 'Adresse incomplète' } };
