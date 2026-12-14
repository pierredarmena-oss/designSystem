import { useId, useState, type KeyboardEvent } from 'react';
import '../../tokens.css';
import './SearchBar.css';
import { Search } from '../../icons/Search';
import { Item } from '../Item/Item';

export interface SearchBarProps {
  /** Text typed in the bar. Use it with `onChange`. */
  value: string;
  /** Called at each key typed. */
  onChange: (value: string) => void;
  /** Suggestions shown under the bar while typing (Figma `State=Filling`). Empty = no list. */
  results?: string[];
  /** Called when the user picks a suggestion (click or Enter). */
  onSelect?: (value: string) => void;
  /** Hint shown when empty (Figma `Text`). */
  placeholder?: string;
  /** Name of the search, read by screen readers. */
  ariaLabel?: string;
}

/** Empty, Focused and Filled come by themselves (is there text? is the cursor in it?). Filling = focused + results. */
export const SearchBar = ({ value, onChange, results = [], onSelect, placeholder = 'Rechercher', ariaLabel = 'Search' }: SearchBarProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const showList = open && value.length > 0 && results.length > 0;

  const pick = (r: string) => { onSelect?.(r); onChange(r); setOpen(false); };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % results.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + results.length) % results.length); }
    if (e.key === 'Enter') { e.preventDefault(); pick(results[active]); }
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="searchbar">
      <div className={`searchbar__box${value ? ' searchbar__box--filled' : ''}`}>
        <Search />
        <input
          className="searchbar__input"
          type="search"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={showList}
          aria-controls={`${id}-list`}
          aria-activedescendant={showList ? `${id}-${active}` : undefined}
          aria-autocomplete="list"
          value={value}
          placeholder={placeholder}
          onChange={(e) => { onChange(e.target.value); setOpen(true); setActive(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKey}
        />
      </div>
      {showList && (
        <div className="searchbar__menu" role="listbox" id={`${id}-list`} aria-label={ariaLabel}>
          {results.map((r, i) => (
            <Item key={r} id={`${id}-${i}`} role="option" label={r} focused={i === active} onClick={() => pick(r)} />
          ))}
        </div>
      )}
    </div>
  );
};
