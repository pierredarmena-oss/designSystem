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

// ─── In context ─────────────────────────────────────────────
// Simple mock-ups of real screens, to show where the chip goes.

const card = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-4)',
  padding: 'var(--space-6)',
  background: 'var(--color-bg-default)',
  borderRadius: 'var(--radius-md)',
  boxShadow: 'var(--shadow-md)',
  fontFamily: 'var(--font-family)',
  color: 'var(--color-text-default)',
  width: 420,
} as const;

const page = {
  padding: 'var(--space-6)',
  background: 'var(--color-bg-subtle)',
  display: 'inline-block',
} as const;

const caption = {
  fontSize: 12,
  fontWeight: 700,
  textTransform: 'uppercase',
  marginBottom: 'var(--space-1)',
} as const;

export const InContextAmountCard: Story = {
  name: 'In context: amount card',
  render: () => (
    <div style={page}>
      <div style={card}>
        <div style={{ flex: 1, fontSize: 18, fontWeight: 700, lineHeight: '24px' }}>100 € avancés</div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ ...caption, color: 'var(--color-text-subtle)' }}>Utilisé</div>
          <Chip label="00,00 €" status="grey" size="big" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ ...caption, color: 'var(--color-text-interactive)' }}>Disponible</div>
          <Chip label="100,00 €" status="blue" size="big" />
        </div>
      </div>
    </div>
  ),
};

export const InContextDeliveryOption: Story = {
  name: 'In context: delivery option',
  render: () => (
    <div style={page}>
      <div style={card}>
        <span style={{ width: 20, height: 20, borderRadius: '50%', border: '2px solid var(--color-action-default)', boxShadow: 'inset 0 0 0 3px var(--color-bg-default)', background: 'var(--color-action-default)' }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Livraison Eco</div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Livraison en 10 jours ouvrés</div>
        </div>
        <Chip label="Gratuit" status="blue" size="big" />
      </div>
    </div>
  ),
};

export const InContextListRow: Story = {
  name: 'In context: list row',
  render: () => (
    <div style={{ ...page, width: 420 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>En cours de télécollecte</div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Dernière télécollecte le 00/00/0000</div>
        </div>
        <Chip label="14,00 €" status="blue" size="big" />
      </div>
    </div>
  ),
};

export const InContextWarning: Story = {
  name: 'In context: warning (less common)',
  render: () => (
    <div style={page}>
      <div style={card}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Carte bancaire</div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Expire le 31/12/2026</div>
        </div>
        <Chip label="Bientôt expirée" status="orange" />
      </div>
    </div>
  ),
};
