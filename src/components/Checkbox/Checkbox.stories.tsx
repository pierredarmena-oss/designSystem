import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { useState } from 'react';
import { Checkbox } from './Checkbox';

const meta = {
  title: '03 Atoms/Checkbox',
  // One-line description shown on the Catalog page.
  parameters: { docs: { description: { component: 'Lets the user tick one or several independent options.' } } },
  component: Checkbox,
  argTypes: {
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    label: { control: 'text' },
    defaultChecked: { table: { disable: true } },
  },
  args: { label: 'I accept the terms', checked: false, indeterminate: false },
  // The checkbox follows the controls, and a click updates the control.
  render: function Render(args) {
    const [, update] = useArgs();
    return <Checkbox {...args} onChange={(checked) => update({ checked, indeterminate: false })} />;
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By state (Figma: selected, inderterminated)
export const Unchecked: Story = { args: { checked: false } };
export const Checked: Story = { args: { checked: true } };
export const Indeterminate: Story = { args: { checked: false, indeterminate: true, label: 'Select all' } };
export const WithoutLabel: Story = { name: 'Without label', args: { label: undefined, ariaLabel: 'Select this card' } };

export const AllStates: Story = {
  name: 'All states',
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Checkbox ariaLabel="Unchecked" checked={false} onChange={() => {}} />
      <Checkbox ariaLabel="Checked" checked onChange={() => {}} />
      <Checkbox ariaLabel="Indeterminate" indeterminate checked={false} onChange={() => {}} />
    </div>
  ),
};

// ─── In context ─────────────────────────────────────────────
// "Select all" drives the group: indeterminate while only some items are ticked.
const items = ['Groceries', 'Transport', 'Restaurants'];

export const InContextGroup: Story = {
  name: 'In context: select all',
  render: function Group() {
    const [ticked, setTicked] = useState<string[]>(['Transport']);
    const all = ticked.length === items.length;
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
        <legend style={{ fontWeight: 700, marginBottom: 'var(--space-3)' }}>Categories to export</legend>
        <Checkbox label="Select all" checked={all} indeterminate={ticked.length > 0 && !all} onChange={() => setTicked(all ? [] : items)} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingLeft: 'var(--space-6)' }}>
          {items.map((item) => (
            <Checkbox key={item} label={item} checked={ticked.includes(item)}
              onChange={(c) => setTicked(c ? [...ticked, item] : ticked.filter((t) => t !== item))} />
          ))}
        </div>
      </fieldset>
    );
  },
};
