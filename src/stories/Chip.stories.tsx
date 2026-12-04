import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta = {
  title: 'Example/Chip',
  component: Chip,
  tags: ['autodocs'],
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { label: 'Brouillon' } };
export const Success: Story = { args: { label: 'Validé', variant: 'success' } };
export const Warning: Story = { args: { label: 'En attente', variant: 'warning' } };
export const Error: Story = { args: { label: 'Refusé', variant: 'error' } };
export const Selected: Story = { args: { label: 'Filtre', selected: true } };