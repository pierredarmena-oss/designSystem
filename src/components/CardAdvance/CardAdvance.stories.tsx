import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardAdvance } from './CardAdvance';

const meta = {
  title: '04 Molecule/CardAdvance',
  parameters: { docs: { description: { component: 'The Noelse advance: offer it, show used / available, and follow the pay back.' } } },
  component: CardAdvance,
  args: { state: 'available', onAction: () => {} },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
} satisfies Meta<typeof CardAdvance>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Available' };
export const Activated: Story = { args: { state: 'activated' } };
export const ActivatedService: Story = { name: 'Activated (service)', args: { state: 'activatedService', requestedAt: '02/12/2026 à 14:32' } };
export const Pending: Story = { args: { state: 'pending', used: '83,00 €', available: '17,00 €' } };
export const PendingService: Story = { name: 'Pending (service)', args: { state: 'pendingService', used: '50,00 €', available: '50,00 €' } };
export const Failed: Story = { args: { state: 'failed', used: '50,00 €', available: '50,00 €', failedAt: '23/03/2026' } };
