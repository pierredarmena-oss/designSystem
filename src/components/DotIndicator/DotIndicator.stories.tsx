import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DotIndicator } from './DotIndicator';

const meta = {
  title: '03 Atoms/DotIndicator',
  parameters: { docs: { description: { component: 'Shows which slide of a carousel is on screen, and how many there are.' } } },
  component: DotIndicator,
  argTypes: {
    total: { control: { type: 'range', min: 2, max: 8 } },
    active: { control: { type: 'range', min: 0, max: 7 } },
    bg: { control: 'inline-radio', options: ['default', 'brand'] },
  },
  args: { total: 4, active: 1, bg: 'default' },
  decorators: [
    (Story, { args }) => (
      <div style={{ width: 344, padding: 'var(--space-2) 0', borderRadius: 'var(--radius-sm)', background: args.bg === 'brand' ? 'var(--color-bg-brand)' : 'transparent' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DotIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By background
export const OnDefault: Story = { name: 'Bg default', args: { bg: 'default' } };
export const OnBrand: Story = { name: 'Bg brand', args: { bg: 'brand' } };

// Clickable: each dot is a button
export const Clickable: Story = {
  render: function Clickable(args) {
    const [active, setActive] = useState(0);
    return <DotIndicator {...args} active={active} onChange={setActive} ariaLabel="Onboarding" />;
  },
};

// ─── In context ─────────────────────────────────────────────
const slides = ['Pay with your phone', 'Get paid faster', 'Track every euro'];

export const InContextOnboarding: Story = {
  name: 'In context: onboarding',
  decorators: [],
  render: function Onboarding() {
    const [i, setI] = useState(0);
    return (
      <div style={{ width: 358, padding: 'var(--space-6) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-brand)', fontFamily: 'var(--font-family)', color: 'var(--color-neutral-n950)', textAlign: 'center' }}>
        <div style={{ height: 120, display: 'grid', placeItems: 'center', fontSize: 24, lineHeight: '32px', fontWeight: 700 }}>{slides[i]}</div>
        <DotIndicator total={slides.length} active={i} bg="brand" onChange={setI} ariaLabel="Onboarding" />
      </div>
    );
  },
};
