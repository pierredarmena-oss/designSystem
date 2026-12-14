import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { TabBubble } from './TabBubble';

const meta = {
  title: '04 Molecule/TabBubble',
  parameters: { docs: { description: { component: 'A pill-shaped switch between 2 or 3 views of the same content.' } } },
  component: TabBubble,
  args: { tabs: ['Particulier', 'Professionnel'], selected: 0, ariaLabel: 'Account type', onChange: () => {} },
  argTypes: { selected: { control: { type: 'range', min: 0, max: 2 } }, onChange: { table: { disable: true } } },
  render: function Render(args) {
    const [, update] = useArgs();
    return <TabBubble {...args} onChange={(selected) => update({ selected })} />;
  },
} satisfies Meta<typeof TabBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tab1: Story = { name: 'Selection Tab1' };
export const Tab2: Story = { name: 'Selection Tab2', args: { selected: 1 } };
export const ThreeTabs: Story = { name: '3 tabs', args: { tabs: ['Tab 1', 'Tab 2', 'Tab 3'], selected: 0, ariaLabel: 'Period' } };
