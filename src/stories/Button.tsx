import type { ReactNode } from 'react';
import '../tokens.css';
import './button.css';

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
  /** Called on click. Not called when disabled. */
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
  onClick,
}: ButtonProps) => {
  const small = size === 'small' && sizable.includes(style);
  const classes = ['btn', `btn--${style}`, small && 'btn--small', disabled && 'btn--disabled'].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={classes}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
    >
      {prefixIcon && <span className="btn__icon">{prefixIcon}</span>}
      {label}
      {suffixIcon && <span className="btn__icon">{suffixIcon}</span>}
    </button>
  );
};
