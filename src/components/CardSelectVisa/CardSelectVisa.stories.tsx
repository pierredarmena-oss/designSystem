import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { CardSelectVisa } from './CardSelectVisa';

const meta = {
  title: '04 Molecule/CardSelectVisa',
  parameters: { docs: { description: { component: 'Choose which saved bank card pays, or add a new one.' } } },
  component: CardSelectVisa,
  args: {
    cards: [
      { brand: 'visa', last4: '0042', holder: 'Marie Martin', expiry: '09/28' },
      { brand: 'mastercard', last4: '4821', holder: 'Marie Martin', expiry: '02/27' },
    ],
    selected: 0,
    onAdd: () => {},
  },
  render: function Render(args) {
    const [, update] = useArgs();
    return <CardSelectVisa {...args} onChange={(selected) => update({ selected })} />;
  },
  decorators: [(Story) => <div style={{ width: 358, minHeight: 330 }}><Story /></div>],
} satisfies Meta<typeof CardSelectVisa>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { open: true } };
export const Disabled: Story = { args: { disabled: true } };
