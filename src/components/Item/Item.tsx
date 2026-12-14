import type { ReactNode } from 'react';
import '../../tokens.css';
import './Item.css';

export interface ItemProps {
  /** Main text (Figma `Text item`). */
  label: string;
  /** Second line under the label (Figma `Detail list`). */
  detail?: string;
  /** Amount on the right (Figma `Amount`). */
  amount?: string;
  /** Icon on the left (Figma `Show left icon` + `Icon`). */
  icon?: ReactNode;
  /** Highlighted row (Figma `Focused=True`): the option under the keyboard or the finger. */
  focused?: boolean;
  /** Called on click. */
  onClick?: () => void;
  /** Used by SearchBar: id + role for the list. */
  id?: string;
  role?: string;
}

export const Item = ({ label, detail, amount, icon, focused = false, onClick, id, role }: ItemProps) => (
  <div id={id} role={role} aria-selected={role === 'option' ? focused : undefined} className={`item${focused ? ' item--focused' : ''}`} onClick={onClick} onMouseDown={(e) => e.preventDefault()}>
    {icon && <span className="item__icon">{icon}</span>}
    <span className="item__text">
      <span className="item__label">{label}</span>
      {detail && <span className="item__detail">{detail}</span>}
    </span>
    {amount && <span className="item__amount">{amount}</span>}
  </div>
);
