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

export const Blue: Story = { args: { label: 'Catégorie', status: 'blue' } };
export const Green: Story = { args: { label: 'Validé', status: 'green' } };
export const Orange: Story = { args: { label: 'En attente', status: 'orange' } };
export const Red: Story = { args: { label: 'Refusé', status: 'red' } };
export const Grey: Story = { args: { label: 'Archivé', status: 'grey' } };

export const Neutral: Story = { args: { label: 'Brouillon', status: 'neutral' } };
export const Selected: Story = { args: { label: 'Filtre', status: 'neutral', selected: true } };

export const Small: Story = { args: { label: 'Small', size: 'small' } };
export const Big: Story = { args: { label: 'Big', size: 'big' } };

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
