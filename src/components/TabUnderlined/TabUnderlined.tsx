import { useRef, type KeyboardEvent } from 'react';
import '../../tokens.css';
import './TabUnderlined.css';

export interface TabUnderlinedProps {
  /** Labels of the tabs (Figma `_ItemTab` › `Text`). Short: one word each. */
  tabs: string[];
  /** Index of the selected tab (Figma `On=true`). */
  selected: number;
  /** Called with the index of the tab the user picks. */
  onChange: (index: number) => void;
  /** What the tabs switch, read by screen readers. */
  ariaLabel?: string;
}

/** Text tabs with a thick underline under the selected one. For switching sections of a page. */
export const TabUnderlined = ({ tabs, selected, onChange, ariaLabel }: TabUnderlinedProps) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = (selected + d + tabs.length) % tabs.length;
    onChange(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="tabunderlined" role="tablist" aria-label={ariaLabel} onKeyDown={onKey}>
      {tabs.map((t, i) => (
        <button
          key={t}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          aria-selected={i === selected}
          tabIndex={i === selected ? 0 : -1}
          className={`tabunderlined__tab${i === selected ? ' tabunderlined__tab--on' : ''}`}
          onClick={() => onChange(i)}
        >
          {t}
        </button>
      ))}
    </div>
  );
};
