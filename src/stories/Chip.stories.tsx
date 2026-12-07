import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta = {
  title: 'Example/Chip',
  component: Chip,
  argTypes: {
    label: { description: 'Text shown inside the chip. Keep it to 1–2 words.' },
    variant: { description: 'Semantic color of the chip.', control: 'inline-radio' },
    selected: { description: 'Adds a border in the text color (not in the Figma spec yet).' },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { label: 'Brouillon' } };
export const Success: Story = { args: { label: 'Validé', variant: 'success' } };
export const Warning: Story = { args: { label: 'En attente', variant: 'warning' } };
export const Error: Story = { args: { label: 'Refusé', variant: 'error' } };
export const Selected: Story = { args: { label: 'Filtre', selected: true } };
export const AllVariants: Story = {
  args: { label: 'Chip' },
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip label="Brouillon" />
      <Chip label="Validé" variant="success" />
      <Chip label="En attente" variant="warning" />
      <Chip label="Refusé" variant="error" />
      <Chip label="Filtre" selected />
    </div>
  ),
};
