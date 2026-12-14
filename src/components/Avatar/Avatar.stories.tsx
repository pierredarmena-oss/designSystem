import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';
import photo from './assets/photo.jpg';

const meta = {
  title: '03 Atoms/Avatar',
  parameters: { docs: { description: { component: 'Represents a person or a company: initials, a photo, or a button to add one.' } } },
  component: Avatar,
  argTypes: {
    kind: { control: 'inline-radio', options: ['text', 'image', 'button'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    src: { control: 'inline-radio', options: ['none', 'photo'], mapping: { none: undefined, photo } },
  },
  args: { name: 'Marie Martin', kind: 'text', size: 'md' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By kind
export const Text: Story = { args: { kind: 'text', size: 'lg' } };
export const OneInitial: Story = { name: 'Text, company name', args: { name: 'Noelse', kind: 'text', size: 'lg' } };
export const Image: Story = { args: { kind: 'image', size: 'lg', src: photo } };
export const Button: Story = { args: { kind: 'button', size: 'lg' } };
export const ButtonWithPhoto: Story = { name: 'Button with photo', args: { kind: 'button', size: 'lg', src: photo } };

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar name="Marie Martin" size="md" />
      <Avatar name="Marie Martin" size="lg" />
      <Avatar name="Marie Martin" kind="image" src={photo} size="md" />
      <Avatar name="Marie Martin" kind="image" src={photo} size="lg" />
      <Avatar name="Marie Martin" kind="button" size="md" />
      <Avatar name="Marie Martin" kind="button" size="lg" />
    </div>
  ),
};

// ─── In context ─────────────────────────────────────────────
const people = [
  { name: 'Marie Martin', iban: 'FR76 •••• 4521', src: photo },
  { name: 'Lucas Bernard', iban: 'FR76 •••• 0098' },
  { name: 'Boulangerie', iban: 'FR76 •••• 7713' },
];

export const InContextList: Story = {
  name: 'In context: beneficiaries',
  render: () => (
    <div style={{ width: 358, fontFamily: 'var(--font-family)', color: 'var(--color-text-default)' }}>
      {people.map((p) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) 0' }}>
          <Avatar name={p.name} kind={p.src ? 'image' : 'text'} src={p.src} />
          <div>
            <div style={{ fontWeight: 700 }}>{p.name}</div>
            <div style={{ fontSize: 14, color: 'var(--color-text-subtle)' }}>{p.iban}</div>
          </div>
        </div>
      ))}
    </div>
  ),
};
