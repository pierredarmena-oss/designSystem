import type { ReactNode } from 'react';
import '../../tokens.css';
import './Header.css';
import { ArrowLeft } from '../../icons/ArrowLeft';
import { Call } from '../../icons/Call';
import { StatusBar } from './StatusBar';

export interface HeaderProps {
  /** `title` names the page. `instruction` tells the user what to do on this step (Figma `kind`). */
  kind?: 'title' | 'instruction';
  /** `kind="title"`: the page name, one line. `kind="instruction"`: the headline (Figma `Insight`). */
  title: string;
  /** `kind="instruction"` only: words of the headline to highlight in brand gold, e.g. "accroche". */
  highlight?: string;
  /** `kind="instruction"` only: optional sentence under the headline (Figma `Description`). */
  description?: string;
  /** Shows the iPhone status bar (Figma `StatusBar`). On for mobile screens, off on web. */
  statusBar?: boolean;
  /** Back button on the left (Figma `Prefix icon`). Called on tap. Leave it out on the home screen. */
  onBack?: () => void;
  /** Icon button on the right (Figma `Suffix`). Default Figma icon: help (headset). */
  suffix?: { icon?: ReactNode; label: string; onClick?: () => void };
}

const Highlighted = ({ text, highlight }: { text: string; highlight?: string }) => {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...rest] = text.split(highlight);
  return <>{before}<span className="header__highlight">{highlight}</span>{rest.join(highlight)}</>;
};

export const Header = ({ kind = 'title', title, highlight, description, statusBar = true, onBack, suffix }: HeaderProps) => (
  <header className={`header header--${kind}`}>
    {statusBar && <div className="header__status"><StatusBar /></div>}
    <div className="header__nav">
      {onBack ? (
        <button type="button" className="header__icon" onClick={onBack} aria-label="Back"><ArrowLeft /></button>
      ) : <span className="header__icon header__icon--empty" />}
      {kind === 'title' ? <h1 className="header__title">{title}</h1> : <span className="header__stretch" />}
      {suffix ? (
        <button type="button" className="header__icon" onClick={suffix.onClick} aria-label={suffix.label}>{suffix.icon ?? <Call />}</button>
      ) : <span className="header__icon header__icon--empty" />}
    </div>
    {kind === 'instruction' && (
      <div className="header__instruction">
        <h1 className="header__headline"><Highlighted text={title} highlight={highlight} /></h1>
        {description && <p className="header__description">{description}</p>}
      </div>
    )}
  </header>
);
