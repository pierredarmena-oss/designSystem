import type { ReactNode } from 'react';
import '../../tokens.css';
import './CardTransaction.css';
import { Star } from '../../icons/Star';

export interface CardTransactionProps {
  /** Who or what (merchant, person, "Avance Noelse"). */
  title: string;
  /** Second line: date, category, status. */
  detail?: string;
  /** Amount without sign, already formatted (`12,50 €`). */
  amount: string;
  /**
   * Figma `Transaction`:
   * `income` = money in (blue, "+") · `outcome` = money out (default text, "-") ·
   * `scheduled` = planned, not done yet (grey) · `failed` = refused or cancelled (grey) ·
   * `advance` = a Noelse advance (amount in a blue pill).
   */
  kind?: 'income' | 'outcome' | 'scheduled' | 'failed' | 'advance';
  /** Icon or logo on the left (default: star). */
  icon?: ReactNode;
  onClick?: () => void;
}

const SIGN = { income: '+', outcome: '-', scheduled: '-', failed: '-', advance: '+' };
const SR = { income: 'reçu', outcome: 'débité', scheduled: 'programmé', failed: 'échoué', advance: 'avance' };

/** One line of the account history: who, when, how much, and in which direction. */
export const CardTransaction = ({ title, detail, amount, kind = 'outcome', icon, onClick }: CardTransactionProps) => {
  const body = (
    <>
      <span className="card-transaction__icon">{icon ?? <Star />}</span>
      <span className="card-transaction__info">
        <span className="card-transaction__title">{title}</span>
        {detail && <span className="card-transaction__detail">{detail}</span>}
      </span>
      <span className="card-transaction__amount">
        <span aria-hidden="true">{SIGN[kind]} </span>{amount}
        <span className="card-transaction__sr"> ({SR[kind]})</span>
      </span>
    </>
  );
  const cls = `card-transaction card-transaction--${kind}`;
  return onClick ? <button type="button" className={cls} onClick={onClick}>{body}</button> : <div className={cls}>{body}</div>;
};
