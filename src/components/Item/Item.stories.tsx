import type { Meta, StoryObj } from '@storybook/react-vite';
import { Item } from './Item';
import { Card } from '../../icons/Card';

const meta = {
  title: '04 Molecule/Item',
  parameters: { docs: { description: { component: 'One row of a list or a menu: a label, and optionally an icon, a detail and an amount.' } } },
  component: Item,
  args: { label: 'Item', focused: false },
  argTypes: { icon: { control: 'inline-radio', options: ['none', 'card'], mapping: { none: undefined, card: <Card /> } }, role: { table: { disable: true } }, id: { table: { disable: true } } },
  decorators: [(Story) => <div style={{ width: 350 }}><Story /></div>],
} satisfies Meta<typeof Item>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Focused: Story = { args: { focused: true } };
export const Full: Story = { name: 'With icon, detail and amount', args: { label: 'Carrefour', detail: 'Card payment · Today', amount: '−24,90 €', icon: <Card /> } };
