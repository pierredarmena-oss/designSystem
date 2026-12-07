import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment } from 'react';
import { Chip } from './Chip';

const meta = {
  title: 'Example/Chip',
  component: Chip,
  argTypes: {
    // Same values as the Figma spec
    status: { control: 'inline-radio', options: ['blue', 'green', 'orange', 'red', 'grey'] },
    size: { control: 'inline-radio', options: ['small', 'big'] },
    // Code-only options, hidden from the docs and controls
    selected: { table: { disable: true } },
  },
  args: { label: 'Chip', status: 'blue', size: 'small' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default = blue, small (as in Figma). Use its controls to try every option.
export const Default: Story = {};

// By status
export const Green: Story = { args: { label: 'Green', status: 'green' } };
export const Orange: Story = { args: { label: 'Orange', status: 'orange' } };
export const Red: Story = { args: { label: 'Red', status: 'red' } };
export const Grey: Story = { args: { label: 'Grey', status: 'grey' } };

// By size
export const Small: Story = { args: { label: 'Small', size: 'small' } };
export const Big: Story = { args: { label: 'Big', size: 'big' } };

const statuses = ['blue', 'green', 'orange', 'red', 'grey'] as const;

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: 8, alignItems: 'center', fontFamily: 'sans-serif', fontSize: 12 }}>
      {(['small', 'big'] as const).map((size) => (
        <Fragment key={size}>
          <span style={{ color: '#737373', paddingRight: 8 }}>{size}</span>
          {statuses.map((status) => (
            <Chip key={`${size}-${status}`} label={status} status={status} size={size} />
          ))}
        </Fragment>
      ))}
    </div>
  ),
};
