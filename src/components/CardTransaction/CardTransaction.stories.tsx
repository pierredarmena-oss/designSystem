import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardTransaction } from './CardTransaction';
import { NoelseMark } from '../../icons/NoelseMark';

const meta = {
  title: '04 Molecule/CardTransaction',
  parameters: { docs: { description: { component: 'One line of the account history: who, when, how much, and in which direction.' } } },
  component: CardTransaction,
  args: { title: 'Boulangerie Paul', detail: "Aujourd'hui · Alimentation", amount: '4,20 €', kind: 'outcome' },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div style={{ width: 400, display: 'grid', gap: 8 }}><Story /></div>],
} satisfies Meta<typeof CardTransaction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Outcome' };
export const Income: Story = { args: { kind: 'income', title: 'Virement de Paul', detail: 'Hier', amount: '50,00 €' } };
export const Scheduled: Story = { args: { kind: 'scheduled', title: 'Loyer', detail: 'Programmé le 05/01', amount: '650,00 €' } };
export const Failed: Story = { args: { kind: 'failed', title: 'Netflix', detail: 'Paiement refusé', amount: '13,49 €' } };
export const Advance: Story = { args: { kind: 'advance', title: 'Avance Noelse', detail: '12/12', amount: '100,00 €', icon: <NoelseMark /> } };
export const History: Story = {
  name: 'In a history',
  render: () => (
    <>
      <CardTransaction kind="income" title="Virement de Paul" detail="Hier" amount="50,00 €" />
      <CardTransaction title="Boulangerie Paul" detail="Hier" amount="4,20 €" />
      <CardTransaction kind="scheduled" title="Loyer" detail="Programmé le 05/01" amount="650,00 €" />
      <CardTransaction kind="failed" title="Netflix" detail="Paiement refusé" amount="13,49 €" />
    </>
  ),
};
