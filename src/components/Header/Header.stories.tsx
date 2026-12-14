import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './Header';
import { Close } from '../../icons/Close';

const meta = {
  title: '03 Atoms/Header',
  parameters: { docs: { description: { component: 'The top of a screen: status bar, back button, and the page title or the instruction of the step.' } } },
  component: Header,
  argTypes: {
    kind: { control: 'inline-radio', options: ['title', 'instruction'] },
    onBack: { control: 'boolean', mapping: { true: () => {}, false: undefined } },
    suffix: { control: 'inline-radio', options: ['none', 'help', 'close'], mapping: { none: undefined, help: { label: 'Help' }, close: { label: 'Close', icon: <Close /> } } },
  },
  args: { kind: 'title', title: 'Choose a bank', statusBar: true, onBack: (() => {}) as never, suffix: { label: 'Help' } },
  decorators: [(Story) => <div style={{ width: 390, boxShadow: 'var(--shadow-md)' }}><Story /></div>],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// By kind
export const Title: Story = { args: { kind: 'title', title: 'My cards' } };
export const Instruction: Story = {
  args: { kind: 'instruction', title: 'Enter your phone number', highlight: 'phone number', description: 'We will send you a code to confirm it.', suffix: undefined },
};

// Options
export const WithoutStatusBar: Story = { name: 'Without status bar (web)', args: { statusBar: false } };
export const WithClose: Story = { name: 'With close icon', args: { title: 'New transfer', suffix: { label: 'Close', icon: <Close /> } } };
export const Home: Story = { name: 'Home (no back button)', args: { title: 'Accounts', onBack: undefined, suffix: undefined } };
export const LongTitle: Story = { name: 'Long title (ellipsis)', args: { title: 'Add a new beneficiary to your account' } };
