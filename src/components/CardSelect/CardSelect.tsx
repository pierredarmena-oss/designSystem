import { useId, useState, type KeyboardEvent } from 'react';
import '../../tokens.css';
import './CardSelect.css';
import { ChevronDown } from '../../icons/ChevronDown';
import { Item } from '../Item/Item';

export interface CardSelectProps {
  /** Choices shown in the list. */
  options: string[];
  /** Selected choice. */
  value?: string;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Figma `isOpen`: list open (controlled). Leave empty to let the component handle it. */
  open?: boolean;
  /** Figma `inactive=True`: can't be opened, no chevron. */
  disabled?: boolean;
  /** Accessible name when there is no visible label around. */
  ariaLabel?: string;
  onChange?: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
}

/** A white card that opens a list of Items to pick one (a lightweight select). */
export const CardSelect = ({ options, value, placeholder = 'Choisir', open: openProp, disabled = false, ariaLabel, onChange, onOpenChange }: CardSelectProps) => {
  const [openState, setOpenState] = useState(false);
  const open = (openProp ?? openState) && !disabled;
  const [active, setActive] = useState(Math.max(0, options.indexOf(value ?? '')));
  const id = useId();
  const setOpen = (o: boolean) => { setOpenState(o); onOpenChange?.(o); };
  const pick = (i: number) => { onChange?.(options[i]); setOpen(false); };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + options.length) % options.length);
    } else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault(); pick(active);
    } else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className={`card-select${open ? ' card-select--open' : ''}${disabled ? ' card-select--disabled' : ''}`}>
      <button
        type="button"
        className="card-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      >
        <span className={`card-select__value${value ? '' : ' card-select__value--empty'}`}>{value || placeholder}</span>
        {!disabled && <span className="card-select__chevron"><ChevronDown /></span>}
      </button>
      {open && (
        <div className="card-select__list" role="listbox" id={`${id}-list`}>
          {options.map((o, i) => (
            <Item key={o} id={`${id}-${i}`} role="option" label={o} focused={i === active} onClick={() => pick(i)} />
          ))}
        </div>
      )}
    </div>
  );
};
