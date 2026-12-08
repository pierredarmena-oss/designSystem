import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { expect, within } from 'storybook/test';
import { TextField } from './TextField';
import { Camera } from '../../icons/Camera';
import { Card } from '../../icons/Card';

const meta = {
  title: '04 Molecule/TextField',
  // One-line description shown on the Catalog page.
  parameters: { docs: { description: { component: 'The main field to type text: an email, a name, an IBAN, an amount.' } } },
  component: TextField,
  // Figma draws the field 352px wide. In code it takes the width of its container.
  decorators: [(Story) => <div style={{ width: 352 }}><Story /></div>],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    big: { control: 'boolean' },
    disabled: { control: 'boolean' },
    currency: { control: 'boolean' },
    // Figma has an on/off toggle for each icon: here you pick "none" or the Figma default icon
    iconLeft: { control: 'inline-radio', options: ['none', 'card'], mapping: { none: undefined, card: <Card /> } },
    iconRight: { control: 'inline-radio', options: ['none', 'camera'], mapping: { none: undefined, camera: <Camera /> } },
  },
  args: { label: 'Email', big: false, disabled: false, currency: false },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default = Empty: the Figma default. Click in it and type: it becomes Focused, then Filled.
export const Default: Story = {};

// By state. Empty, Focused and Filled come by themselves; Error is set with the `error` message.
export const Empty: Story = {};

export const Focused: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    input.focus();
    await expect(input).toHaveFocus();
  },
  parameters: {
    // Only one field can have the focus: in side-by-side there would be two. Captured in light only.
    chromatic: { modes: { 'light + dark': { disable: true }, light: { theme: 'light' } } },
  },
};

export const Filled: Story = { args: { defaultValue: 'pierre@noelse.com' } };

export const Error: Story = {
  args: { defaultValue: 'pierre@noelse', error: 'Enter a valid email, e.g. name@domain.com' },
};

export const Disabled: Story = { args: { defaultValue: 'pierre@noelse.com', disabled: true } };

// By size
export const Big: Story = { args: { label: 'Amount', defaultValue: '1 250', big: true } };

// Options
export const WithIcons: Story = {
  name: 'With icons',
  args: { label: 'Card number', iconLeft: <Card />, iconRight: <Camera /> },
};

export const WithCurrency: Story = {
  name: 'With currency',
  args: { label: 'Amount', defaultValue: '1 250', big: true, currency: true, inputMode: 'decimal' },
};

export const WithoutLabel: Story = {
  name: 'Without label',
  args: { label: undefined, placeholder: 'Search', 'aria-label': 'Search' },
};

// Every Figma state x size, side by side
const Cell = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{ fontFamily: 'sans-serif', fontSize: 12, color: '#737373' }}>{title}</span>
    {children}
  </div>
);

export const AllVariants: Story = {
  name: 'All variants',
  decorators: [(Story) => <div style={{ width: 720 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {[false, true].map((big) => (
        <div key={String(big)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Cell title={`Empty${big ? ' · big' : ''}`}><TextField label="Label" big={big} /></Cell>
          <Cell title={`Filled${big ? ' · big' : ''}`}><TextField label="Label" big={big} defaultValue="Content" /></Cell>
          <Cell title={`Error${big ? ' · big' : ''}`}><TextField label="Label" big={big} defaultValue="Content" error="Error detail" /></Cell>
          <Cell title={`Disabled empty${big ? ' · big' : ''}`}><TextField label="Label" big={big} disabled /></Cell>
          <Cell title={`Disabled filled${big ? ' · big' : ''}`}><TextField label="Label" big={big} defaultValue="Content" disabled /></Cell>
        </div>
      ))}
    </div>
  ),
};

// In context: a small transfer form
export const InContext: Story = {
  name: 'In context',
  render: () => (
    <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
      <TextField label="Beneficiary name" defaultValue="Marie Dupont" autoComplete="name" />
      <TextField label="IBAN" defaultValue="FR76 3000 6000 01" error="This IBAN is too short" />
      <TextField label="Amount" big currency inputMode="decimal" required />
    </form>
  ),
};
