import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';

const meta = {
  title: '03 Atoms/Label',
  parameters: { docs: { description: { component: 'A small capitalized title above a group of content, with a built-in space above it.' } } },
  component: Label,
  argTypes: {
    padding: { control: 'inline-radio', options: [8, 16, 32] },
    as: { table: { disable: true } },
  },
  args: { text: 'Recent transactions', padding: 16 },
  // Dashed outline to show the space included in the label
  decorators: [(Story) => <div style={{ outline: '1px dashed var(--color-border-subtle)', width: 240 }}><Story /></div>],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By padding
export const Padding8: Story = { name: 'Padding 8', args: { padding: 8 } };
export const Padding16: Story = { name: 'Padding 16', args: { padding: 16 } };
export const Padding32: Story = { name: 'Padding 32', args: { padding: 32 } };

// ─── In context ─────────────────────────────────────────────
const item = { padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)', fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' } as const;

export const InContextList: Story = {
  name: 'In context: list sections',
  decorators: [],
  render: () => (
    <div style={{ width: 358 }}>
      <Label as="h3" text="Today" padding={8} />
      <div style={item}>Carrefour · −24,90 €</div>
      <div style={item}>SNCF · −45,00 €</div>
      <Label as="h3" text="Yesterday" padding={32} />
      <div style={item}>Salary · +2 100,00 €</div>
    </div>
  ),
};
