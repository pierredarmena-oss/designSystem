import '../../tokens.css';
import './NoelseCard.css';
import { Copy } from '../../icons/Copy';
import { NoelseLogo } from './assets/NoelseLogo';
import { CardMark, Mastercard } from './assets/CardArt';

export interface NoelseCardProps {
  /** Which side, matching Figma `view verso`. The recto is the default; show the verso only when the user asks for the card details. */
  view?: 'recto' | 'verso';
  /** Thumbnail size (112px wide), matching Figma `Small size`. Name and number are hidden. Recto only. */
  small?: boolean;
  /** Card type shown under the logo (Figma `Type`): Classic, Business, Ambassador. */
  type?: string;
  /** Cardholder name, recto (Figma `Name`). */
  name?: string;
  /** Full card number (Figma `Card number`). The recto only shows the last 4 digits. */
  cardNumber?: string;
  /** Expiry date, verso (Figma `Expiration`), e.g. "05/28". */
  expiration?: string;
  /** Security code, verso (Figma `CVV`). */
  cvv?: string;
  /** Shows the "100 €" advance ribbon (Figma `Show €100`). Classic only. */
  showAdvance?: boolean;
  /** Verso: called when the user taps the copy button next to the number. */
  onCopy?: () => void;
}

export const NoelseCard = ({
  view = 'recto',
  small = false,
  type = 'Classic',
  name = 'John Doe',
  cardNumber = '5678 3289 2726 4345',
  expiration = '05/28',
  cvv = '403',
  showAdvance = false,
  onCopy,
}: NoelseCardProps) => {
  const last4 = cardNumber.replace(/\s/g, '').slice(-4);
  const label = `Noelse ${type} card ending in ${last4}`;

  if (view === 'verso' && !small) {
    return (
      <div className="noelse-card noelse-card--verso" role="group" aria-label={label}>
        <div className="noelse-card__brand noelse-card__brand--left">
          <NoelseLogo />
          <span className="noelse-card__type">{type}</span>
        </div>
        <div className="noelse-card__details">
          <div className="noelse-card__number">
            <span>{cardNumber}</span>
            <button type="button" className="noelse-card__copy" onClick={onCopy} aria-label="Copy card number"><Copy /></button>
          </div>
          <div className="noelse-card__meta">
            <div><div className="noelse-card__label">Expire fin</div><div className="noelse-card__value">{expiration}</div></div>
            <div><div className="noelse-card__label">CVV</div><div className="noelse-card__value">{cvv}</div></div>
          </div>
        </div>
      </div>
    );
  }

  const recto = (
    <div className="noelse-card noelse-card--recto" role="img" aria-label={label}>
      <span className="noelse-card__mark"><CardMark /></span>
      {showAdvance && <span className="noelse-card__advance">100 €</span>}
      <div className="noelse-card__brand">
        <NoelseLogo />
        <span className="noelse-card__type">{type}</span>
      </div>
      <div className="noelse-card__holder">
        <span className="noelse-card__name">{name}</span>
        <span className="noelse-card__last4">**** {last4}</span>
      </div>
      <span className="noelse-card__mastercard"><Mastercard /></span>
    </div>
  );

  return small ? <div className="noelse-card-small">{recto}</div> : recto;
};
