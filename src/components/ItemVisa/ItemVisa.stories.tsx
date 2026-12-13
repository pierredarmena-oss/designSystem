import type { Meta, StoryObj } from '@storybook/react-vite';
import { ItemVisa } from './ItemVisa';

const meta = {
  title: '04 Molecule/ItemVisa',
  parameters: { docs: { description: { component: 'One saved bank card in a list: logo, masked number, holder and expiry.' } } },
  component: ItemVisa,
  args: { brand: 'mastercard', last4: '4821', holder: 'Marie Martin', expiry: '09/28', focused: false },
  decorators: [(Story) => <div style={{ width: 326 }}><Story /></div>],
} satisfies Meta<typeof ItemVisa>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Focused: Story = { args: { focused: true, brand: 'visa' } };
