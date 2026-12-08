import type { ReactNode } from 'react';
import '../../tokens.css';
import './Button.css';

export interface ButtonProps {
  /** Text of the button (Figma `Text`). Always visible, even with icons. */
  label: string;
  /** Visual style, matching the Figma `Style` property. */
  style?: 'primary' | 'secondary' | 'brand' | 'text' | 'hyperlink' | 'delete';
  /** Greyed out and not clickable. Stays focusable for screen readers. */
  disabled?: boolean;
  /** `small` = Figma `size=small`. Only for primary, secondary and brand. */
  size?: 'default' | 'small';
  /** Icon before the label (Figma `prefix icon`). Primary and secondary, default size only. */
  prefixIcon?: ReactNode;
  /** Icon after the label (Figma `suffix icon`). Primary and secondary, default size only. */
  suffixIcon?: ReactNode;
  /** Shows a spinner instead of the label while an action runs. Primary and secondary only. Not clickable meanwhile. */
  loading?: boolean;
  /** Stretches to the width of its container (mobile), up to 448px (web). */
  fullWidth?: boolean;
  /** Called on click. Not called when disabled or loading. */
  onClick?: () => void;
}

const sizable = ['primary', 'secondary', 'brand'];

export const Button = ({
  label,
  style = 'primary',
  disabled = false,
  size = 'default',
  prefixIcon,
  suffixIcon,
  loading = false,
  fullWidth = false,
  onClick,
}: ButtonProps) => {
  const small = size === 'small' && sizable.includes(style);
  const busy = loading && (style === 'primary' || style === 'secondary');
  const classes = ['btn', `btn--${style}`, small && 'btn--small', disabled && 'btn--disabled', busy && 'btn--loading', fullWidth && 'btn--full']
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      className={classes}
      aria-disabled={disabled || busy || undefined}
      aria-busy={busy || undefined}
      onClick={disabled || busy ? undefined : onClick}
    >
      {busy && <span className="btn__spinner" aria-hidden="true" />}
      {prefixIcon && <span className="btn__icon">{prefixIcon}</span>}
      {label}
      {suffixIcon && <span className="btn__icon">{suffixIcon}</span>}
    </button>
  );
};
