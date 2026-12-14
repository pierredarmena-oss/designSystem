import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Card } from './Card';
import { Card as CardIcon } from '../../icons/Card';

const meta = {
  title: '04 Molecule/Card',
  parameters: { docs: { description: { component: 'A white row with an icon and a label: a menu entry, a setting with a switch, a person.' } } },
  component: Card,
  args: { label: 'Mes cartes', style: 'default', inactive: false },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div style={{ width: 358, display: 'grid', gap: 8 }}><Story /></div>],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: <CardIcon />, onClick: () => {} } };
export const WithDetail: Story = { name: 'With detail', args: { icon: <CardIcon />, detail: '2 cartes actives' } };
export const Switch: Story = {
  args: { style: 'switch', label: 'Notifications', checked: true },
  render: function Render(args) {
    const [, update] = useArgs();
    return <Card {...args} onCheckedChange={(checked) => update({ checked })} />;
  },
};
export const User: Story = { args: { style: 'user', label: 'Marie Martin', detail: 'Bénéficiaire' } };
export const Disabled: Story = { args: { style: 'disabled', label: 'Plafonds', inactive: true } };
export const Locked: Story = { args: { style: 'locked', label: 'Carte virtuelle', inactive: true } };
export const Inactive: Story = { name: 'Inactive (no background)', args: { inactive: true } };
export const List: Story = {
  name: 'In a list',
  render: () => (
    <>
      <Card label="Mes cartes" icon={<CardIcon />} onClick={() => {}} />
      <Card label="Notifications" style="switch" checked />
      <Card label="Marie Martin" style="user" detail="Bénéficiaire" />
      <Card label="Carte virtuelle" style="locked" />
    </>
  ),
};
