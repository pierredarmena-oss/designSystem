import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notif } from './Notif';

const meta = {
  title: '03 Atoms/Notif',
  // One-line description shown on the Catalog page.
  parameters: { docs: { description: { component: 'A small round badge that shows a count of unread items, alerts or pending actions.' } } },
  component: Notif,
  argTypes: {
    // Same values as the Figma `Color` property
    color: { control: 'inline-radio', options: ['blue', 'green', 'orange', 'red', 'grey'] },
    number: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: { number: '1', color: 'blue' },
} satisfies Meta<typeof Notif>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default = blue, the Figma default. Use its controls to try every option.
export const Default: Story = {};

// By color
export const Green: Story = { args: { color: 'green' } };
export const Orange: Story = { args: { color: 'orange' } };
export const Red: Story = { args: { color: 'red' } };
export const Grey: Story = { args: { color: 'grey' } };

const colors = ['blue', 'green', 'orange', 'red', 'grey'] as const;

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, max-content)', gap: 16, alignItems: 'center', justifyItems: 'center', fontFamily: 'sans-serif', fontSize: 12, color: '#737373' }}>
      {colors.map((color) => <Notif key={color} number="1" color={color} />)}
      {colors.map((color) => <span key={color}>{color}</span>)}
    </div>
  ),
};

// Numbers of different lengths: the badge stays a circle for one digit and grows for more.
export const Numbers: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Notif number="3" />
      <Notif number="12" />
      <Notif number="99+" />
    </div>
  ),
};
