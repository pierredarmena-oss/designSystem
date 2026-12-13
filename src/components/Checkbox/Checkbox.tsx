import { useEffect, useRef, type ChangeEvent } from 'react';
import '../../tokens.css';
import './Checkbox.css';

export interface CheckboxProps {
  /** Ticked or not (Figma `selected`). Use it with `onChange` to control the checkbox. */
  checked?: boolean;
  /** Starting value when you don't control it yourself. */
  defaultChecked?: boolean;
  /** "Partly selected" (Figma `inderterminated`): some, but not all, items of a group are ticked. Shown as a dash. */
  indeterminate?: boolean;
  /** Text next to the box. Clicking it ticks the box too. Without it, give an `ariaLabel`. */
  label?: string;
  /** Read by screen readers when there is no visible label. */
  ariaLabel?: string;
  /** Called with the new value when the user ticks or unticks. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Name sent with the form. */
  name?: string;
  /** Value sent with the form when ticked. */
  value?: string;
}

/** Box drawn exactly like the Figma vector (2px inside border, 3px radius, check inside). */
const CheckedBox = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 4C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V19C4 19.2652 4.10536 19.5196 4.29289 19.7071C4.48043 19.8946 4.73478 20 5 20H19C19.2652 20 19.5196 19.8946 19.7071 19.7071C19.8946 19.5196 20 19.2652 20 19V5C20 4.73478 19.8946 4.48043 19.7071 4.29289C19.5196 4.10536 19.2652 4 19 4H5ZM2.87868 2.87868C3.44129 2.31607 4.20435 2 5 2H19C19.7957 2 20.5587 2.31607 21.1213 2.87868C21.6839 3.44129 22 4.20435 22 5V19C22 19.7957 21.6839 20.5587 21.1213 21.1213C20.5587 21.6839 19.7957 22 19 22H5C4.20435 22 3.44129 21.6839 2.87868 21.1213C2.31607 20.5587 2 19.7957 2 19V5C2 4.20435 2.31607 3.44129 2.87868 2.87868ZM18.7071 7.29289C19.0976 7.68342 19.0976 8.31658 18.7071 8.70711L10.7071 16.7071C10.3166 17.0976 9.68342 17.0976 9.29289 16.7071L6.29289 13.7071C5.90237 13.3166 5.90237 12.6834 6.29289 12.2929C6.68342 11.9024 7.31658 11.9024 7.70711 12.2929L10 14.5858L17.2929 7.29289C17.6834 6.90237 18.3166 6.90237 18.7071 7.29289Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
  </svg>
);

export const Checkbox = ({ checked, defaultChecked, indeterminate = false, label, ariaLabel, onChange, name, value }: CheckboxProps) => {
  const ref = useRef<HTMLInputElement>(null);
  // "indeterminate" only exists as a JavaScript property of the native checkbox, not as an HTML attribute.
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={`checkbox${indeterminate ? ' checkbox--indeterminate' : ''}`}>
      <input
        ref={ref}
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        defaultChecked={defaultChecked}
        aria-label={label ? undefined : ariaLabel}
        aria-checked={indeterminate ? 'mixed' : undefined}
        onChange={(e) => onChange?.(e.target.checked, e)}
        name={name}
        value={value}
      />
      <span className="checkbox__box" aria-hidden="true">
        <span className="checkbox__empty" />
        <span className="checkbox__checked"><CheckedBox /></span>
        <span className="checkbox__dash" />
      </span>
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  );
};
