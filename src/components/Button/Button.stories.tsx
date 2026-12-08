import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment } from 'react';
import { fn } from 'storybook/test';
import { Button } from './Button';
import { Star } from '../../icons/Star';
import { Check } from '../../icons/Check';

const meta = {
  title: '03 Atoms/Button',
  // One-line description shown on the Catalog page.
  parameters: { docs: { description: { component: 'The main control to trigger an action, from the main call to action to a destructive one.' } } },
  component: Button,
  argTypes: {
    // Same values as the Figma properties
    style: { control: 'inline-radio', options: ['primary', 'secondary', 'brand', 'text', 'hyperlink', 'delete'] },
    size: { control: 'inline-radio', options: ['default', 'small'] },
    disabled: { control: 'boolean' },
    // From the spec (not drawn in Figma)
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    // Figma has an on/off toggle for each icon: here you pick "none" or the Figma placeholder icon
    prefixIcon: { control: 'inline-radio', options: ['none', 'star'], mapping: { none: undefined, star: <Star /> } },
    suffixIcon: { control: 'inline-radio', options: ['none', 'check'], mapping: { none: undefined, check: <Check /> } },
    onClick: { table: { disable: true } },
  },
  args: { label: 'Button', style: 'primary', size: 'default', disabled: false, loading: false, fullWidth: false, onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default = primary, default size: the Figma default. Use its controls to try every option.
export const Default: Story = {};

// By style
export const Primary: Story = { args: { style: 'primary' } };
export const Secondary: Story = { args: { style: 'secondary' } };
export const Brand: Story = { args: { style: 'brand' } };
export const Text: Story = { args: { style: 'text' } };
export const Hyperlink: Story = { args: { style: 'hyperlink' } };
export const Delete: Story = { args: { style: 'delete', label: 'Delete' } };

// By size and state
export const Small: Story = { args: { size: 'small' } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Button label="Button" loading />
      <Button label="Button" style="secondary" loading />
      <Button label="Button" size="small" loading />
    </div>
  ),
};
export const FullWidth: Story = {
  name: 'Full width',
  args: { fullWidth: true },
  render: (args) => (
    <div style={{ width: 600, display: 'flex', flexDirection: 'column', gap: 16, fontFamily: 'sans-serif', fontSize: 12, color: '#737373' }}>
      <div style={{ width: 358, display: 'flex', flexDirection: 'column', gap: 4 }}>Mobile (358px)<Button {...args} /></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>Web (max 448px)<Button {...args} /></div>
    </div>
  ),
};
export const WithIcons: Story = { name: 'With icons', args: { prefixIcon: <Star />, suffixIcon: <Check /> } };

const styles = ['primary', 'secondary', 'brand', 'text', 'hyperlink', 'delete'] as const;
const rows = [
  { name: 'default', size: 'default', disabled: false },
  { name: 'disabled', size: 'default', disabled: true },
  { name: 'small', size: 'small', disabled: false },
  { name: 'small disabled', size: 'small', disabled: true },
] as const;

// Only the 13 combinations drawn in Figma
const inFigma = (s: string, size: string, disabled: boolean) =>
  (size === 'default' || ['primary', 'secondary', 'brand'].includes(s)) && (!disabled || ['primary', 'secondary'].includes(s));

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'max-content repeat(6, max-content)', gap: 16, alignItems: 'center', fontFamily: 'sans-serif', fontSize: 12, color: '#737373' }}>
      <span />
      {styles.map((s) => <span key={s}>{s}</span>)}
      {rows.map((row) => (
        <Fragment key={row.name}>
          <span style={{ paddingRight: 8 }}>{row.name}</span>
          {styles.map((s) => (
            <div key={s}>
              {inFigma(s, row.size, row.disabled) && <Button label="Button" style={s} size={row.size} disabled={row.disabled} />}
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  ),
};

// ─── Combinations ───────────────────────────────────────────
// From the spec's "Combinations" table.

const screen = { width: 358, display: 'flex', gap: 'var(--space-4)', fontFamily: 'var(--font-family)' } as const;

export const PairCancelConfirm: Story = {
  name: 'Combination: Cancel + Confirm',
  render: () => (
    <div style={screen}>
      <Button label="Annuler" style="secondary" fullWidth />
      <Button label="Confirmer" fullWidth />
    </div>
  ),
};

export const PairPrimaryText: Story = {
  name: 'Combination: Primary + Text below',
  render: () => (
    <div style={{ ...screen, flexDirection: 'column', alignItems: 'center' }}>
      <Button label="Continuer" fullWidth />
      <Button label="Plus tard" style="text" />
    </div>
  ),
};
