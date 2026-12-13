import '../../tokens.css';
import './CardNumberForm.css';
import { Label } from '../Label/Label';
import { TextField } from '../TextField/TextField';
import { InfoPanel } from '../InfoPanel/InfoPanel';
import { Card } from '../../icons/Card';
import cb from './assets/cb.svg';
import visa from './assets/visa.svg';
import mastercard from './assets/mastercard.svg';
import amex from './assets/amex.svg';

export interface CardNumberFormValues {
  number: string;
  expiration: string;
  cvc: string;
  holder: string;
}

export interface CardNumberFormProps {
  /** Starting values (Figma `Filled=True` = every field filled). */
  defaultValues?: Partial<CardNumberFormValues>;
  /** Error message per field, shown under it. */
  errors?: Partial<Record<keyof CardNumberFormValues, string>>;
  /** Hides the cardholder name, e.g. for a payment link where it's already known (Figma `PaymentLink`). */
  hideHolder?: boolean;
}

/** The block to type a bank card: number, expiry date, CVC and cardholder. Built from Label, TextField and InfoPanel. */
export const CardNumberForm = ({ defaultValues = {}, errors = {}, hideHolder = false }: CardNumberFormProps) => (
  <div className="cardform">
    <div className="cardform__head">
      <Label text="Carte" padding={8} as="span" />
      <div className="cardform__logos" aria-label="Accepted cards: CB, Visa, Mastercard, American Express" role="img">
        <img src={cb} width={35} height={24} alt="" />
        <img src={visa} width={38} height={24} alt="" />
        <img src={mastercard} width={31} height={20} alt="" />
        <img src={amex} width={37} height={24} alt="" />
      </div>
    </div>
    <TextField label="Numéro de carte" placeholder="0000 0000 0000 0000" iconLeft={<Card />} inputMode="numeric" autoComplete="cc-number" defaultValue={defaultValues.number} error={errors.number} />
    <div className="cardform__row">
      <div className="cardform__col">
        <Label text="Date d'expiration" padding={8} as="span" />
        <TextField label="MM/AA" placeholder="MM/AA" inputMode="numeric" autoComplete="cc-exp" defaultValue={defaultValues.expiration} error={errors.expiration} />
      </div>
      <div className="cardform__col">
        <Label text="CVC" padding={8} as="span" />
        <TextField label="3 ou 4 chiffres" placeholder="000" inputMode="numeric" autoComplete="cc-csc" defaultValue={defaultValues.cvc} error={errors.cvc} />
      </div>
    </div>
    <InfoPanel>🔒 Les numéros de carte sont sécurisés conformément aux exigences de la norme mondiale PCI DSS</InfoPanel>
    {!hideHolder && (
      <div>
        <Label text="Titulaire" padding={8} as="span" />
        <TextField label="Nom" placeholder="Ex : Eric Dupont" autoComplete="cc-name" defaultValue={defaultValues.holder} error={errors.holder} />
      </div>
    )}
  </div>
);
