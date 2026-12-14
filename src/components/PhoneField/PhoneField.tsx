import type { InputHTMLAttributes, ReactNode } from 'react';
import '../../tokens.css';
import './PhoneField.css';
import { TextField } from '../TextField/TextField';
import { FlagFR } from '../../icons/FlagFR';

/**
 * Phone number field: a country box (flag) + a TextField.
 * Like TextField, Empty / Focus / Filled come by themselves; Error comes from the `error` message.
 */
export interface PhoneFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label of the number field (floats on the border once filled). */
  label?: string;
  /** Error message under the field (Figma `State=Error`). Also turns the country box red. */
  error?: string;
  /** Flag of the country code. Default: France. */
  flag?: ReactNode;
  /** Name of the country, read by screen readers on the country button. */
  country?: string;
  /** Called when the user taps the country box, to open a country picker. */
  onCountryClick?: () => void;
  /** Adds 16px of space above the field (Figma `Top margin`). */
  topMargin?: boolean;
}

export const PhoneField = ({ label = 'Téléphone', error, flag, country = 'France (+33)', onCountryClick, topMargin = false, disabled, placeholder = 'Numéro de téléphone', ...inputProps }: PhoneFieldProps) => (
  <div className={`phonefield${topMargin ? ' phonefield--margin' : ''}${error ? ' phonefield--error' : ''}${disabled ? ' phonefield--disabled' : ''}`}>
    <button type="button" className="phonefield__country" onClick={onCountryClick} disabled={disabled} aria-label={`Country code: ${country}`}>
      {flag ?? <FlagFR />}
    </button>
    <TextField
      {...inputProps}
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
      label={label}
      placeholder={placeholder}
      error={error}
      disabled={disabled}
    />
  </div>
);
