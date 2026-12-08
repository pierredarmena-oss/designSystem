import '../../tokens.css';
import './Notif.css';

export interface NotifProps {
  /** Number shown in the badge (Figma `Number`). Keep it short: "3", "12", "9+". */
  number: string | number;
  /** Color of the badge, matching the Figma `Color` property. */
  color?: 'blue' | 'green' | 'orange' | 'red' | 'grey';
  /** Read by screen readers instead of the number, e.g. "3 unread notifications". */
  ariaLabel?: string;
}

export const Notif = ({ number, color = 'blue', ariaLabel }: NotifProps) => (
  <span className={`notif notif--${color}`} aria-label={ariaLabel} role={ariaLabel ? 'status' : undefined}>
    {number}
  </span>
);
