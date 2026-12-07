import '../tokens.css';
import './chip.css';

export interface ChipProps {
  /** Text shown inside the chip. Keep it to 1–2 words. */
  label: string;
  /** Color of the chip, matching the Figma `Status` property. `neutral` is code only (not in Figma). */
  status?: 'blue' | 'green' | 'orange' | 'red' | 'grey' | 'neutral';
  /** `small` = Figma `Size=Md` (20px high), `big` = Figma `Size=Sm` (28px high). */
  size?: 'small' | 'big';
  /** Adds an outline in the text color. Code only (not in Figma). */
  selected?: boolean;
  /** Read by screen readers instead of the label, when the label alone is not clear. */
  ariaLabel?: string;
}

export const Chip = ({ label, status = 'blue', size = 'small', selected = false, ariaLabel }: ChipProps) => {
  return (
    <span className={`chip chip--${status} chip--${size}${selected ? ' chip--selected' : ''}`} aria-label={ariaLabel}>
      {label}
    </span>
  );
};
