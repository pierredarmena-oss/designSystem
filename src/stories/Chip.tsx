import './chip.css';

export interface ChipProps {
  label: string;
  variant?: 'neutral' | 'success' | 'warning' | 'error';
  selected?: boolean;
}

export const Chip = ({ label, variant = 'neutral', selected = false }: ChipProps) => {
  return (
    <span className={`chip chip--${variant} ${selected ? 'chip--selected' : ''}`}>
      {label}
    </span>
  );
};