import '../../tokens.css';
import './Chip.css';

export interface ChipProps {
  /** Text shown inside the chip. Keep it to 1–2 words. */
  label: string;
  /** Color of the chip, matching the Figma `Status` property. */
  status?: 'blue' | 'green' | 'orange' | 'red' | 'grey' | 'neutral';
  /** Size of the chip. `big` (default) = Figma `Size=Sm`, `small` = Figma `Size=Md`. */
  size?: 'small' | 'big';
  /** Adds an outline in the text color. Code only (not in Figma). */
  selected?: boolean;
  /** Read by screen readers instead of the label, when the label alone is not clear. */
  ariaLabel?: string;
}

export const Chip = ({ label, status = 'blue', size = 'big', selected = false, ariaLabel }: ChipProps) => {
  return (
    <span className={`chip chip--${status} chip--${size}${selected ? ' chip--selected' : ''}`} aria-label={ariaLabel}>
      {label}
    </span>
  );
};
