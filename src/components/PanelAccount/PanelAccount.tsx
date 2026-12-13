import type { ReactNode } from 'react';
import '../../tokens.css';
import '../AccountCard/AccountThumb.css';
import './PanelAccount.css';
import { More } from '../../icons/More';
import { Plus } from '../../icons/Plus';
import { Transfer } from '../../icons/Transfer';
import { Share } from '../../icons/Share';
import { Lock } from '../../icons/Lock';
import { Pig } from '../../icons/Pig';
import { Card } from '../../icons/Card';
import { Bank } from '../../icons/Bank';
import { ArrowLeft } from '../../icons/ArrowLeft';
import { Chip } from '../Chip/Chip';
import { AccountThumb, type AccountType } from '../AccountCard/AccountThumb';

export interface PanelAction {
  label: string;
  icon: ReactNode;
  /** Locked action: lock icon, greyed label, not tappable. */
  locked?: boolean;
  onClick?: () => void;
}

export interface PanelAccountProps {
  /**
   * Figma `Type`. It sets the default actions:
   * `main` Alimenter / Virements / IBAN · `mainRegistered` same, locked · `limited` Virements locked ·
   * `project` Épargner (pro: Alimenter) / Récupérer · `pos`, `posVirtual`, `online` Encaisser / Récupérer ·
   * `agreg` Envoyer / IBAN · `all` = total of all accounts, no actions.
   */
  type?: AccountType;
  /** Figma `Pro`: black card, gold text. */
  pro?: boolean;
  /** Balance, already formatted. */
  amount: string;
  /** Account name. For `all`: the number of accounts ("12 comptes"). */
  name: string;
  /** Small mention under the name (offer, project, shop). */
  mention?: string;
  /** `limited` only: text of the chip replacing the balance. */
  limitLabel?: string;
  /** Replace the default actions. */
  actions?: PanelAction[];
  /** "More" button top right. Hidden when empty. */
  onMore?: () => void;
}

const Back = () => <span style={{ display: 'inline-flex', transform: 'rotate(-90deg)' }}><ArrowLeft /></span>;
const Up = () => <span style={{ display: 'inline-flex', transform: 'rotate(90deg)' }}><ArrowLeft /></span>;

const defaults = (type: AccountType, pro: boolean): PanelAction[] => {
  const feed = { label: 'Alimenter', icon: <Plus /> };
  const send = { label: 'Virements', icon: <Transfer /> };
  const iban = { label: 'IBAN FR', icon: <Share /> };
  const back = { label: 'Récupérer', icon: <Back /> };
  switch (type) {
    case 'mainRegistered': return [feed, send, iban].map((a) => ({ ...a, locked: true }));
    case 'limited': return [feed, { ...send, locked: true }, iban];
    case 'project': return [pro ? feed : { label: 'Épargner', icon: <Pig /> }, back];
    case 'pos': return [back];
    case 'posVirtual': case 'online': return [{ label: 'Encaisser', icon: <Card /> }, back];
    case 'agreg': return [{ label: 'Envoyer', icon: <Up /> }, iban];
    case 'all': return [];
    default: return [feed, send, iban];
  }
};

/** The big account card on top of the home screen: balance, name and the main actions of that account. */
export const PanelAccount = ({ type = 'main', pro = false, amount, name, mention, limitLabel, actions, onMore }: PanelAccountProps) => {
  const list = actions ?? defaults(type, pro);
  return (
    <section className={`panel-account panel-account--${type}${pro ? ' panel-account--pro' : ''}`} aria-label={name}>
      <div className="panel-account__top">
        {type === 'all' ? <span className="account-thumb" aria-hidden="true"><Bank /></span> : <AccountThumb type={type} pro={pro} />}
        {onMore && <button type="button" className="panel-account__more" aria-label="Plus d’options" onClick={onMore}><More /></button>}
      </div>
      <div className="panel-account__info">
        {type === 'all' && <span className="panel-account__name">{name}</span>}
        {type === 'limited' ? <Chip label={limitLabel ?? 'Limité'} status="orange" /> : <span className="panel-account__amount">{amount}</span>}
        {type === 'all' ? <span className="panel-account__mention">Solde total</span> : <span className="panel-account__name">{name}</span>}
        {mention && type !== 'all' && <span className="panel-account__mention">{mention}</span>}
      </div>
      {list.length > 0 && (
        <div className="panel-account__actions">
          {list.map((a) => (
            <button key={a.label} type="button" className={`panel-account__action${a.locked ? ' panel-account__action--locked' : ''}`} disabled={a.locked} onClick={a.onClick}>
              <span className="panel-account__action-icon">{a.locked ? <Lock /> : a.icon}</span>
              <span className="panel-account__action-label">{a.label}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
