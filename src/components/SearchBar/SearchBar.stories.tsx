import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { SearchBar } from './SearchBar';

const banks = ['BNP Paribas', 'Banque Populaire', 'Boursorama', 'Crédit Agricole', 'Crédit Mutuel', 'LCL', 'Société Générale'];

const meta = {
  title: '04 Molecule/SearchBar',
  parameters: { docs: { description: { component: 'A field to search a list, with suggestions under it while typing.' } } },
  component: SearchBar,
  args: { value: '', placeholder: 'Rechercher', onChange: () => {} },
  argTypes: { results: { table: { disable: true } }, onChange: { table: { disable: true } } },
  decorators: [(Story) => <div style={{ width: 350, minHeight: 260 }}><Story /></div>],
  render: function Render(args) {
    // Local state: the bar keeps what you type, and filters a list of banks.
    const [value, setValue] = useState(args.value);
    const results = banks.filter((b) => b.toLowerCase().includes(value.toLowerCase())).slice(0, 3);
    return <SearchBar {...args} value={value} results={results} onChange={setValue} ariaLabel="Search a bank" />;
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = {};
export const Filled: Story = { args: { value: 'Boursorama' } };
export const Filling: Story = {
  name: 'Filling (suggestions)',
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox');
    await userEvent.type(input, 'ba');
    await expect(await within(canvasElement).findByRole('listbox')).toBeInTheDocument();
  },
  parameters: { chromatic: { modes: { 'light + dark': { disable: true }, light: { theme: 'light' } } } },
};
