import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment } from 'react';
import { Chip } from './Chip';
import noelseIcon from './assets/noelse-icon.png';
import radioSelected from './assets/radio-selected.png';
import noelseCard from './assets/noelse-card.png';

const meta = {
  title: '03 Atoms/Chip',
  // One-line description shown on the Catalog page.
  parameters: { docs: { description: { component: 'A compact label that highlights a key piece of information, like a price or a benefit.' } } },
  component: Chip,
  argTypes: {
    // Same values as the Figma spec
    status: { control: 'inline-radio', options: ['blue', 'green', 'orange', 'red', 'grey'] },
    size: { control: 'inline-radio', options: ['big', 'small'] },
    // Code-only options, hidden from the docs and controls
    selected: { table: { disable: true } },
  },
  args: { label: 'Chip', status: 'blue', size: 'big' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default = blue, big (most used size, e.g. for amounts). Use its controls to try every option.
export const Default: Story = {};

// By status
export const Green: Story = { args: { label: 'Green', status: 'green' } };
export const Orange: Story = { args: { label: 'Orange', status: 'orange' } };
export const Red: Story = { args: { label: 'Red', status: 'red' } };
export const Grey: Story = { args: { label: 'Grey', status: 'grey' } };

// By size
export const Big: Story = { args: { label: 'Big', size: 'big' } };
export const Small: Story = { args: { label: 'Small', size: 'small' } };

const statuses = ['blue', 'green', 'orange', 'red', 'grey'] as const;

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: 8, alignItems: 'center', fontFamily: 'sans-serif', fontSize: 12 }}>
      {(['big', 'small'] as const).map((size) => (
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
// Rebuilt from the Figma frames CardAdvance (6753:4564), CardDelivery (6753:4045)
// and the "Oppostion" screen (Noelse Card file, 8275:30499).

const font = { fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' } as const;

const card = {
  ...font,
  display: 'flex',
  alignItems: 'center',
  padding: 'var(--space-4)',
  background: 'var(--color-bg-default)',
  borderRadius: 'var(--radius-sm)',
  width: 358,
  boxSizing: 'border-box',
} as const;

const canvas = { padding: 'var(--space-6)', background: 'var(--color-bg-subtle)', display: 'inline-block' } as const;

const label = { fontSize: 12, lineHeight: '16px', fontWeight: 500, textTransform: 'uppercase' } as const; // Label/xs

export const InContextAmountCard: Story = {
  name: 'In context: CardAdvance',
  render: () => (
    <div style={canvas}>
      <div style={{ ...card, gap: 'var(--space-1)', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.12))' }}>
        <img src={noelseIcon} width={48} height={48} alt="" />
        <div style={{ fontSize: 16, lineHeight: '18px', fontWeight: 700 }}>100 €<br />avancés</div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <span style={{ ...label, color: 'var(--color-neutral-n400)' }}>Utilisé</span>
            <Chip label="00,00 €" status="grey" size="big" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <span style={{ ...label, color: 'var(--color-text-interactive)' }}>Disponible</span>
            <Chip label="100,00 €" status="blue" size="big" />
          </div>
        </div>
      </div>
    </div>
  ),
};

export const InContextDeliveryOption: Story = {
  name: 'In context: CardDelivery',
  render: () => (
    <div style={canvas}>
      <div style={{ ...card, width: 361, gap: 'var(--space-4)' }}>
        <img src={radioSelected} width={24} height={24} alt="" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 700 }}>Livraison Eco</div>
          <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500 }}>Livraison en 10 jours ouvrés</div>
        </div>
        <Chip label="Gratuit" status="blue" size="big" />
      </div>
    </div>
  ),
};

export const InContextScreen: Story = {
  name: 'In context: on a screen',
  render: () => (
    <div style={{ ...font, width: 390, background: 'var(--color-bg-default)', borderRadius: 32, boxShadow: 'var(--shadow-md)', overflow: 'hidden' }}>
      <p style={{ margin: 0, padding: '24px 16px 16px', fontSize: 24, lineHeight: '32px', fontWeight: 700 }}>
        Votre carte <span style={{ color: 'var(--color-brand-b500)' }}>digitale</span> et{' '}
        <span style={{ color: 'var(--color-brand-b500)' }}>physique</span> ont été remplacées gratuitement
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-4)' }}>
        <Chip label="Nouvelle carte" status="green" size="small" />
        <img src={noelseCard} width={325} height={217} alt="Carte Noelse Classic" />
      </div>
    </div>
  ),
};
