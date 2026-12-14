import type { ChangeEvent } from 'react';
import '../../tokens.css';
import './Radio.css';

export interface RadioProps {
  /** Chosen or not (Figma `selected`). In a group, only one radio is chosen at a time. */
  checked?: boolean;
  /** Starting value when you don't control it yourself. */
  defaultChecked?: boolean;
  /** Color, matching the Figma `Style` property. `blue` on light screens, `black` on brand (cream) backgrounds. */
  style?: 'blue' | 'black';
  /** Greyed out and not clickable (Figma `disabled`). */
  disabled?: boolean;
  /** Text next to the circle. Clicking it chooses the radio too. Without it, give an `ariaLabel`. */
  label?: string;
  /** Read by screen readers when there is no visible label. */
  ariaLabel?: string;
  /** Same `name` for every radio of a group: that's what makes them exclusive. */
  name?: string;
  /** Value sent with the form when chosen. */
  value?: string;
  /** Called when the user chooses this radio. */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const Radio = ({ checked, defaultChecked, style = 'blue', disabled = false, label, ariaLabel, name, value, onChange }: RadioProps) => (
  <label className={`radio radio--${style}${disabled ? ' radio--disabled' : ''}`}>
    <input
      type="radio"
      className="radio__input"
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      aria-label={label ? undefined : ariaLabel}
      name={name}
      value={value}
      onChange={onChange}
    />
    <span className="radio__circle" aria-hidden="true" />
    {label && <span className="radio__label">{label}</span>}
  </label>
);
