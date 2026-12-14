import { useRef, type KeyboardEvent } from 'react';
import '../../tokens.css';
import './TabBubble.css';

export interface TabBubbleProps {
  /** 2 or 3 labels (Figma `Tab1 Text`, `Tab2 Text`, `Selection=3 tab`). */
  tabs: string[];
  /** Index of the selected tab (Figma `Selection`). */
  selected: number;
  /** Called with the index of the tab the user picks. */
  onChange: (index: number) => void;
  /** What the tabs switch, read by screen readers, e.g. "Account type". */
  ariaLabel?: string;
}

/** A pill-shaped switch between 2 or 3 views of the same content (e.g. Particulier / Professionnel). */
export const TabBubble = ({ tabs, selected, onChange, ariaLabel }: TabBubbleProps) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = (selected + d + tabs.length) % tabs.length;
    onChange(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="tabbubble" role="tablist" aria-label={ariaLabel} onKeyDown={onKey}>
      {tabs.map((t, i) => (
        <button
          key={t}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          aria-selected={i === selected}
          tabIndex={i === selected ? 0 : -1}
          className={`tabbubble__tab${i === selected ? ' tabbubble__tab--on' : ''}`}
          onClick={() => onChange(i)}
        >
          {t}
        </button>
      ))}
    </div>
  );
};
