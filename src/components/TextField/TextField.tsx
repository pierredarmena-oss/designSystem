import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { ChevronDown } from '../../icons/ChevronDown';
import { FlagEU } from '../../icons/FlagEU';
import '../../tokens.css';
import './TextField.css';

/**
 * In Figma, `State` (Empty / Focused / Filled / Error) is a property you pick.
 * In code, the field finds Empty, Focused and Filled by itself (is there text? is the cursor in it?).
 * Only Error is set by hand, by giving an `error` message.
 */
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label (Figma `Label` + `Show Label`). Shown inside the empty field, then floats on the border. */
  label?: string;
  /** Error message shown under the field (Figma `State=Error` + `Error detail text`). Empty = no error. */
  error?: string;
  /** Big size: 24px bold text, 64px high (Figma `Big`). */
  big?: boolean;
  /** Icon on the left (Figma `Show icon left` + `Icon left`). */
  iconLeft?: ReactNode;
  /** Icon on the right (Figma `Show icon right` + `Icon right`). */
  iconRight?: ReactNode;
  /** Shows the currency (EU flag + EUR) on the right, for amounts only (Figma `Show Currency`). */
  currency?: boolean;
}

export const TextField = ({
  label,
  error,
  big = false,
  iconLeft,
  iconRight,
  currency = false,
  id,
  placeholder,
  disabled,
  className,
  ...inputProps
}: TextFieldProps) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  const classes = [
    'textfield',
    big && 'textfield--big',
    error && 'textfield--error',
    disabled && 'textfield--disabled',
    label && 'textfield--has-label',
    iconLeft && 'textfield--has-icon-left',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div className="textfield__box">
        {iconLeft && <span className="textfield__icon">{iconLeft}</span>}
        <input
          {...inputProps}
          id={inputId}
          className="textfield__input"
          disabled={disabled}
          // A blank placeholder lets the CSS know when the field is empty (to place the label).
          placeholder={placeholder ?? ' '}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : inputProps['aria-describedby']}
        />
        {label && <label className="textfield__label" htmlFor={inputId}>{label}</label>}
        {iconRight && <span className="textfield__icon">{iconRight}</span>}
        {currency && (
          <span className="textfield__currency">
            <FlagEU />
            EUR
            <ChevronDown />
          </span>
        )}
      </div>
      {error && <p id={errorId} className="textfield__error" role="alert">{error}</p>}
    </div>
  );
};
