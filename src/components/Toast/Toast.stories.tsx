import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { Toast } from './Toast';
import { Button } from '../Button/Button';

const meta = {
  title: '03 Atoms/Toast',
  parameters: { docs: { description: { component: 'A short message that confirms an action worked, or that it failed.' } } },
  component: Toast,
  argTypes: { state: { control: 'inline-radio', options: ['success', 'failed'] } },
  args: { message: 'Changes saved', state: 'success' },
  decorators: [(Story) => <div style={{ width: 358 }}><Story /></div>],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By state
export const Success: Story = { args: { message: 'Transfer sent', state: 'success' } };
export const Failed: Story = { args: { message: 'Transfer failed', state: 'failed' } };

// ─── In context ─────────────────────────────────────────────
// The page shows the toast at the bottom, then hides it after 3 seconds.
export const InContextScreen: Story = {
  name: 'In context: after an action',
  decorators: [],
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Screen() {
    const [toast, setToast] = useState<null | 'success' | 'failed'>(null);
    useEffect(() => {
      if (toast !== 'success') return;
      const t = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(t);
    }, [toast]);
    return (
      <div style={{ position: 'relative', width: 390, height: 420, borderRadius: 32, background: 'var(--color-bg-default)', boxShadow: 'var(--shadow-md)', padding: 'var(--space-4)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        <Button label="Save (success)" onClick={() => setToast('success')} />
        <Button label="Save (failure)" style="secondary" onClick={() => setToast('failed')} />
        {toast && (
          <div style={{ position: 'absolute', left: 16, right: 16, bottom: 24 }}>
            <Toast state={toast} message={toast === 'success' ? 'Changes saved' : 'Saving failed'} />
          </div>
        )}
      </div>
    );
  },
};
