import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta = {
  title: 'Example/Chip',
  component: Chip,
  argTypes: {
    status: { control: 'inline-radio' },
    size: { control: 'inline-radio' },
  },
  args: { label: 'Chip', status: 'blue', size: 'small' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const statuses = ['blue', 'green', 'orange', 'red', 'grey'] as const;

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['small', 'big'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {statuses.map((status) => (
            <Chip key={status} label="Chips" status={status} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
