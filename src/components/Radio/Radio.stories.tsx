import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { useState } from 'react';
import { Radio } from './Radio';

const meta = {
  title: '03 Atoms/Radio',
  parameters: { docs: { description: { component: 'Lets the user choose exactly one option in a short list.' } } },
  component: Radio,
  argTypes: {
    checked: { control: 'boolean' },
    style: { control: 'inline-radio', options: ['blue', 'black'] },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    defaultChecked: { table: { disable: true } },
  },
  args: { label: 'Standard delivery', checked: false, style: 'blue', disabled: false },
  render: function Render(args) {
    const [, update] = useArgs();
    return <Radio {...args} onChange={() => update({ checked: true })} />;
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By state
export const Unselected: Story = { args: { checked: false } };
export const Selected: Story = { args: { checked: true } };
export const Disabled: Story = { args: { checked: true, disabled: true } };

// By style
export const Blue: Story = { args: { checked: true, style: 'blue' } };
export const Black: Story = { args: { checked: true, style: 'black' } };

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'flex', gap: 20 }}>
      <Radio ariaLabel="blue, unselected" checked={false} onChange={() => {}} />
      <Radio ariaLabel="blue, selected" checked onChange={() => {}} />
      <Radio ariaLabel="black, unselected" style="black" checked={false} onChange={() => {}} />
      <Radio ariaLabel="black, selected" style="black" checked onChange={() => {}} />
      <Radio ariaLabel="disabled, unselected" disabled checked={false} onChange={() => {}} />
      <Radio ariaLabel="disabled, selected" disabled checked onChange={() => {}} />
    </div>
  ),
};

// ─── In context ─────────────────────────────────────────────
const options = [
  { value: 'eco', title: 'Eco delivery', text: '10 working days' },
  { value: 'express', title: 'Express delivery', text: '2 working days' },
];

export const InContextGroup: Story = {
  name: 'In context: delivery choice',
  render: function Group() {
    const [value, setValue] = useState('eco');
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', width: 358, fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
        <legend style={{ fontWeight: 700, marginBottom: 'var(--space-3)' }}>Delivery</legend>
        {options.map((o) => (
          <div key={o.value} style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-sm)', background: 'var(--color-bg-subtle)' }}>
            <Radio name="delivery" value={o.value} label={o.title} checked={value === o.value} onChange={() => setValue(o.value)} />
            <div style={{ paddingLeft: 32, fontSize: 14, lineHeight: '20px', color: 'var(--color-text-subtle)' }}>{o.text}</div>
          </div>
        ))}
      </fieldset>
    );
  },
};
