import '../../tokens.css';
import './AccountThumb.css';
import './AccountCard.css';
import { ChevronDown } from '../../icons/ChevronDown';
import { Chip } from '../Chip/Chip';
import { AccountThumb, type AccountType } from './AccountThumb';

export interface SubAccount {
  type: Exclude<AccountType, 'all'>;
  name: string;
  detail?: string;
  amount: string;
}

export interface AccountCardProps {
  /**
   * Figma `Type`: `main` (compte principal) · `mainRegistered` (Découverte offer) · `project` (savings pot) ·
   * `limited` (blocked account: a chip replaces the amount) · `pos` (TPE) · `posVirtual` (TPE virtuel) ·
   * `online` (paiement en ligne) · `agreg` (account from another bank).
   */
  type?: Exclude<AccountType, 'all'>;
  /** Figma `Pro`: professional account (Pro badge, pro icons). */
  pro?: boolean;
  /** Account name (`Compte principal`). */
  name: string;
  /** Second line: offer, project name, bank. */
  detail?: string;
  /** Balance, already formatted. */
  amount?: string;
  /** `limited` only: text of the chip. */
  limitLabel?: string;
  /** Figma `Disabled`: account closed or not available. */
  disabled?: boolean;
  /** Figma `ListOpen`: sub-accounts shown under the main one. Shows a chevron when `subAccounts` is given. */
  open?: boolean;
  subAccounts?: SubAccount[];
  onToggle?: () => void;
  onClick?: () => void;
}

const Row = ({ type, pro, name, detail, amount, limitLabel }: Omit<AccountCardProps, 'disabled' | 'open' | 'subAccounts' | 'onToggle' | 'onClick'>) => (
  <>
    <AccountThumb type={type ?? 'main'} pro={pro} />
    <span className="account-card__info">
      <span className="account-card__name">{name}</span>
      {detail && <span className="account-card__detail">{detail}</span>}
    </span>
    {type === 'limited' ? <Chip label={limitLabel ?? 'Limité'} status="orange" size="small" /> : amount && <span className="account-card__amount">{amount}</span>}
  </>
);

/** An account in the accounts list: logo, name, offer and balance. The main account can unfold its sub-accounts. */
export const AccountCard = ({ type = 'main', pro = false, name, detail, amount, limitLabel, disabled = false, open = false, subAccounts, onToggle, onClick }: AccountCardProps) => {
  const cls = `account-card${pro ? ' account-card--pro' : ''}${disabled ? ' account-card--disabled' : ''}`;
  const row = <Row type={type} pro={pro} name={name} detail={detail} amount={amount} limitLabel={limitLabel} />;
  return (
    <div className={cls} aria-disabled={disabled || undefined}>
      <div className="account-card__main">
        {onClick && !disabled ? <button type="button" className="account-card__row" onClick={onClick}>{row}</button> : <div className="account-card__row">{row}</div>}
        {subAccounts && subAccounts.length > 0 && (
          <button type="button" className={`account-card__toggle${open ? ' account-card__toggle--open' : ''}`} aria-expanded={open} aria-label={open ? 'Masquer les sous-comptes' : 'Afficher les sous-comptes'} onClick={onToggle} disabled={disabled}>
            <ChevronDown />
          </button>
        )}
      </div>
      {open && subAccounts && (
        <ul className="account-card__subs">
          {subAccounts.map((s, i) => (
            <li key={i} className="account-card__row account-card__row--sub"><Row {...s} pro={pro} /></li>
          ))}
        </ul>
      )}
    </div>
  );
};
