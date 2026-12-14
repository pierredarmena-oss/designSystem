import type { Meta, StoryObj } from '@storybook/react-vite';
import { NoelseCard } from './NoelseCard';

const meta = {
  title: '03 Atoms/NoelseCard',
  parameters: { docs: { description: { component: 'The Noelse payment card, front or back, full size or as a thumbnail.' } } },
  component: NoelseCard,
  argTypes: {
    view: { control: 'inline-radio', options: ['recto', 'verso'] },
    type: { control: 'inline-radio', options: ['Classic', 'Business', 'Ambassador'] },
  },
  args: { view: 'recto', small: false, type: 'Classic', name: 'John Doe', cardNumber: '5678 3289 2726 4345', expiration: '05/28', cvv: '403', showAdvance: false },
  decorators: [(Story) => <div style={{ padding: 'var(--space-2)' }}><Story /></div>],
} satisfies Meta<typeof NoelseCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By view and size
export const Recto: Story = {};
export const Verso: Story = { args: { view: 'verso' } };
export const Small: Story = { args: { small: true } };
export const WithAdvance: Story = { name: 'With 100 € advance', args: { showAdvance: true } };

// ─── In context ─────────────────────────────────────────────
export const InContextRow: Story = {
  name: 'In context: summary row',
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', width: 358, padding: 'var(--space-4)', boxSizing: 'border-box', borderRadius: 'var(--radius-sm)', background: 'var(--color-bg-subtle)', fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
      <NoelseCard small />
      <div>
        <div style={{ fontWeight: 700 }}>Noelse Classic</div>
        <div style={{ fontSize: 14, color: 'var(--color-text-subtle)' }}>Ending in 4345</div>
      </div>
    </div>
  ),
};
