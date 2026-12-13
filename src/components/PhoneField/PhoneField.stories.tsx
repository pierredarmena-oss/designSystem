import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { PhoneField } from './PhoneField';

const meta = {
  title: '04 Molecule/PhoneField',
  parameters: { docs: { description: { component: 'The field to type a phone number, with the country code on the left.' } } },
  component: PhoneField,
  args: { label: 'Téléphone', disabled: false, topMargin: false },
  argTypes: { error: { control: 'text' }, flag: { table: { disable: true } } },
  decorators: [(Story) => <div style={{ width: 314 }}><Story /></div>],
} satisfies Meta<typeof PhoneField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By state (Empty, Focus and Filled come by themselves)
export const Empty: Story = {};
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    input.focus();
    await expect(input).toHaveFocus();
  },
  parameters: { chromatic: { modes: { 'light + dark': { disable: true }, light: { theme: 'light' } } } },
};
export const Filled: Story = { args: { defaultValue: '06 13 80 01 00' } };
export const Error: Story = { args: { defaultValue: '06 13 80 01 00 0', error: 'Enter a 10-digit number' } };
export const Disabled: Story = { args: { defaultValue: '06 13 80 01 00', disabled: true } };
