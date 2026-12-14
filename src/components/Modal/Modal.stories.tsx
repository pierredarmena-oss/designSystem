import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const meta = {
  title: '04 Molecule/Modal',
  parameters: { docs: { description: { component: 'Asks the user to confirm or cancel an important action, above the screen.' } } },
  component: Modal,
  args: { title: 'Delete this beneficiary?', text: 'You will need to add them again to send money.', confirmLabel: 'Delete', cancelLabel: 'Cancel', overlay: false },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TitleOnly: Story = { name: 'Title only', args: { title: 'Log out?', text: undefined, confirmLabel: 'Log out' } };

// ─── In context ─────────────────────────────────────────────
export const InContext: Story = {
  name: 'In context: open from a button',
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Open(args) {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ width: 358 }}>
        <Button style="delete" label="Delete beneficiary" onClick={() => setOpen(true)} />
        {open && <Modal {...args} overlay onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} />}
      </div>
    );
  },
};
