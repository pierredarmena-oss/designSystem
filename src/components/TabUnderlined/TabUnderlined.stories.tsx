import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { TabUnderlined } from './TabUnderlined';

const meta = {
  title: '04 Molecule/TabUnderlined',
  parameters: { docs: { description: { component: 'Text tabs with an underline under the selected one, to switch sections of a page.' } } },
  component: TabUnderlined,
  args: { tabs: ['Tout', 'Entrées', 'Sorties', 'Cartes'], selected: 0, ariaLabel: 'Transactions', onChange: () => {} },
  argTypes: { selected: { control: { type: 'range', min: 0, max: 3 } }, onChange: { table: { disable: true } } },
  render: function Render(args) {
    const [, update] = useArgs();
    return <TabUnderlined {...args} onChange={(selected) => update({ selected })} />;
  },
} satisfies Meta<typeof TabUnderlined>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SecondSelected: Story = { name: 'Second tab selected', args: { selected: 1 } };
