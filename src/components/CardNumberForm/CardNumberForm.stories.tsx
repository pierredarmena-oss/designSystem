import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardNumberForm } from './CardNumberForm';

const meta = {
  title: '04 Molecule/CardNumberForm',
  parameters: { docs: { description: { component: 'The block to type a bank card: number, expiry, CVC and cardholder name.' } } },
  component: CardNumberForm,
  args: { hideHolder: false },
} satisfies Meta<typeof CardNumberForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { name: 'Filled false' };
export const Filled: Story = { name: 'Filled true', args: { defaultValues: { number: '4970 1012 3456 7890', expiration: '05/28', cvc: '403', holder: 'John Doe' } } };
export const WithErrors: Story = { name: 'With errors', args: { defaultValues: { number: '4970 1012', expiration: '13/20' }, errors: { number: 'This card number is incomplete', expiration: 'This date has passed' } } };
export const PaymentLink: Story = { name: 'Payment link (no holder)', args: { hideHolder: true } };
