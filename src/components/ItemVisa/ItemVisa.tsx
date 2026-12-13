import '../../tokens.css';
import './ItemVisa.css';
import visa from '../CardNumberForm/assets/visa.svg';
import mastercard from '../CardNumberForm/assets/mastercard.svg';

export interface ItemVisaProps {
  /** Card network: shows its logo. */
  brand?: 'visa' | 'mastercard';
  /** Last 4 digits of the card number. */
  last4: string;
  /** Name on the card. */
  holder: string;
  /** Expiry date, `MM/YY`. */
  expiry: string;
  /** Figma `Focused=True`: the selected card (blue background). */
  focused?: boolean;
  onClick?: () => void;
  /** Used by CardSelectVisa: id + role for the list. */
  id?: string;
  role?: string;
}

const BRAND = { visa: { src: visa, name: 'Visa' }, mastercard: { src: mastercard, name: 'Mastercard' } };

/** One saved bank card in a list: logo, masked number, holder and expiry. */
export const ItemVisa = ({ brand = 'visa', last4, holder, expiry, focused = false, onClick, id, role }: ItemVisaProps) => (
  <div id={id} role={role} aria-selected={role === 'option' ? focused : undefined} className={`item-visa${focused ? ' item-visa--focused' : ''}`} onClick={onClick} onMouseDown={(e) => e.preventDefault()}>
    <img className="item-visa__logo" src={BRAND[brand].src} alt="" />
    <span className="item-visa__text">
      <span className="item-visa__number">{BRAND[brand].name} •••• {last4}</span>
      <span>{holder}</span>
      <span>{expiry}</span>
    </span>
  </div>
);
