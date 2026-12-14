import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Toggle } from './Toggle';

const meta = {
  title: '03 Atoms/Toggle',
  parameters: { docs: { description: { component: 'Turns a setting on or off, with an immediate effect.' } } },
  component: Toggle,
  argTypes: {
    checked: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    defaultChecked: { table: { disable: true } },
  },
  args: { label: 'Contactless payments', checked: false, size: 'md', disabled: false },
  render: function Render(args) {
    const [, update] = useArgs();
    return <Toggle {...args} onChange={(checked) => update({ checked })} />;
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By state
export const Off: Story = { args: { checked: false } };
export const On: Story = { args: { checked: true } };
export const Disabled: Story = { args: { checked: true, disabled: true } };

// By size
export const Md: Story = { name: 'Size md', args: { checked: true, size: 'md' } };
export const Sm: Story = { name: 'Size sm', args: { checked: true, size: 'sm' } };

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 20, alignItems: 'center' }}>
      {(['sm', 'md'] as const).flatMap((size) => [
        <Toggle key={`${size}-off`} size={size} ariaLabel={`${size} off`} checked={false} onChange={() => {}} />,
        <Toggle key={`${size}-off-d`} size={size} ariaLabel={`${size} off disabled`} disabled checked={false} onChange={() => {}} />,
        <Toggle key={`${size}-on`} size={size} ariaLabel={`${size} on`} checked onChange={() => {}} />,
        <Toggle key={`${size}-on-d`} size={size} ariaLabel={`${size} on disabled`} disabled checked onChange={() => {}} />,
      ])}
    </div>
  ),
};

// ─── In context ─────────────────────────────────────────────
const row = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-4)' } as const;

export const InContextSettings: Story = {
  name: 'In context: card settings',
  render: () => (
    <div style={{ width: 358, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg-subtle)', fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
      {['Contactless payments', 'Online payments', 'Withdrawals abroad'].map((t, i) => (
        <div key={t} style={row}>
          <Toggle label={t} defaultChecked={i < 2} />
        </div>
      ))}
    </div>
  ),
};
