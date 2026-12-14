import type { ReactNode } from 'react';
import '../../tokens.css';
import './Card.css';
import { Star } from '../../icons/Star';
import { Lock } from '../../icons/Lock';
import { Toggle } from '../Toggle/Toggle';
import { Avatar } from '../Avatar/Avatar';

export interface CardProps {
  /** Main text of the row (Figma `Title`). */
  label: string;
  /** Optional second line, under the label. */
  detail?: string;
  /**
   * Figma `Style`:
   * `default` = icon + text, tappable · `switch` = with a Toggle on the right ·
   * `user` = an Avatar instead of the icon · `disabled` = greyed text, not tappable ·
   * `locked` = lock icon, the option exists but is not available yet.
   */
  style?: 'default' | 'switch' | 'user' | 'disabled' | 'locked';
  /** Figma `Inactive=True`: no white background, the row sits directly on the page (inside another surface). */
  inactive?: boolean;
  /** Icon on the left (default: star). Ignored for `user` and `locked`. */
  icon?: ReactNode;
  /** `user` only: name for the Avatar initials. */
  userName?: string;
  /** `switch` only: Toggle value. */
  checked?: boolean;
  /** `switch` only. */
  onCheckedChange?: (checked: boolean) => void;
  /** Called on tap (`default` and `user`). */
  onClick?: () => void;
}

export const Card = ({ label, detail, style = 'default', inactive = false, icon, userName, checked, onCheckedChange, onClick }: CardProps) => {
  const blocked = style === 'disabled' || style === 'locked';
  const cls = `card card--${style}${inactive ? ' card--inactive' : ''}`;
  const left = style === 'user' ? <Avatar name={userName ?? label} /> : style === 'locked' ? <Lock /> : icon ?? <Star />;
  const content = (
    <>
      <span className="card__icon">{left}</span>
      <span className="card__text">
        <span className="card__label">{label}</span>
        {detail && <span className="card__detail">{detail}</span>}
      </span>
    </>
  );
  if (style === 'switch') {
    return (
      <label className={cls}>
        {content}
        <Toggle checked={checked} onChange={(v) => onCheckedChange?.(v)} ariaLabel={label} />
      </label>
    );
  }
  if (onClick && !blocked) {
    return <button type="button" className={cls} onClick={onClick}>{content}</button>;
  }
  return <div className={cls} aria-disabled={blocked || undefined}>{content}</div>;
};
