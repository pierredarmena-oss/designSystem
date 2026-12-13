import type { ChangeEvent } from 'react';
import '../../tokens.css';
import './Toggle.css';

export interface ToggleProps {
  /** On or off (Figma `Selected`). Use it with `onChange` to control the toggle. */
  checked?: boolean;
  /** Starting value when you don't control it yourself. */
  defaultChecked?: boolean;
  /** `md` (50x31, the iOS size) or `sm` (36x24, in dense lists). Matches the Figma `size`. */
  size?: 'md' | 'sm';
  /** Greyed out and not clickable (Figma `Disabled=on`). */
  disabled?: boolean;
  /** Text next to the toggle. Without it, give an `ariaLabel`. */
  label?: string;
  /** Read by screen readers when there is no visible label. */
  ariaLabel?: string;
  /** Called with the new value as soon as the user flips it. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
}

export const Toggle = ({ checked, defaultChecked, size = 'md', disabled = false, label, ariaLabel, onChange }: ToggleProps) => (
  <label className={`toggle toggle--${size}${disabled ? ' toggle--disabled' : ''}`}>
    {label && <span className="toggle__label">{label}</span>}
    <input
      type="checkbox"
      role="switch"
      className="toggle__input"
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      aria-label={label ? undefined : ariaLabel}
      onChange={(e) => onChange?.(e.target.checked, e)}
    />
    <span className="toggle__track" aria-hidden="true" />
  </label>
);
