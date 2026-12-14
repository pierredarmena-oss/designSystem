import '../../tokens.css';
import './CardAdvance.css';
import { NoelseMark } from '../../icons/NoelseMark';
import { Button } from '../Button/Button';

export interface CardAdvanceProps {
  /**
   * Figma `State`:
   * `available` = the advance can be activated · `activated` = money advanced, gauge used / available ·
   * `activatedService` = same + the request date and how it is paid back ·
   * `pending` = paying back in progress · `pendingService` = same, with the balance explanation ·
   * `failed` = the pay back failed, the user must top up.
   */
  state?: 'available' | 'activated' | 'activatedService' | 'pending' | 'pendingService' | 'failed';
  /** Advance amount (`100 €`). */
  total?: string;
  /** Amount already used (`83,00 €`). */
  used?: string;
  /** Amount still available (`17,00 €`). */
  available?: string;
  /** Request date, shown with `activatedService`. */
  requestedAt?: string;
  /** Failure date, shown with `failed`. */
  failedAt?: string;
  /** Main action: "Activer" (available), "En savoir plus" (activatedService), "Créditer" (pending, failed). */
  onAction?: () => void;
}

const MSG: Partial<Record<NonNullable<CardAdvanceProps['state']>, (p: CardAdvanceProps) => { title: string; text: string }>> = {
  activatedService: (p) => ({ title: `Demandé le ${p.requestedAt ?? '00/00/0000'}`, text: 'Un prélèvement des montants utilisés sera effectué sur votre compte Noelse à la fin du mois.' }),
  pending: () => ({ title: 'Remboursement en cours…', text: 'Cela peut prendre quelques jours. Créditez votre compte pour accélérer.' }),
  pendingService: () => ({ title: 'Remboursement en cours…', text: 'Le solde de votre compte Noelse est insuffisant pour rembourser la totalité de l’avance.' }),
  failed: (p) => ({ title: 'Remboursement échoué', text: `${p.failedAt ?? '00/00/0000'}, échec de remboursement. Créditez votre compte pour rembourser l’avance.` }),
};

/** The Noelse advance ("Avance"): offer it, show what is used and available, and follow the pay back. */
export const CardAdvance = (props: CardAdvanceProps) => {
  const { state = 'available', total = '100 €', used = '00,00 €', available = '100,00 €', onAction } = props;
  const paying = state === 'pending' || state === 'pendingService' || state === 'failed';
  const msg = MSG[state]?.(props);

  return (
    <section className={`card-advance card-advance--${state}`} aria-label="Avance Noelse">
      <div className="card-advance__head">
        <span className="card-advance__logo"><NoelseMark /></span>
        {state === 'available' ? (
          <>
            <span className="card-advance__info">
              <span className="card-advance__title">Besoin de {total} ?</span>
              <span className="card-advance__detail">Avance disponible</span>
            </span>
            <Button style="text" label="Activer" onClick={onAction} />
          </>
        ) : (
          <>
            <span className="card-advance__info">
              <span className="card-advance__title">{total}</span>
              <span className="card-advance__detail">avancés</span>
            </span>
            <span className="card-advance__gauge">
              <span className="card-advance__used"><span>utilisé</span><strong>{used}</strong></span>
              <span className={`card-advance__left${paying ? ' card-advance__left--off' : ''}`}><span>disponible</span><strong>{available}</strong></span>
            </span>
          </>
        )}
      </div>
      {msg && (
        <div className="card-advance__msg">
          <p className="card-advance__msg-title">{msg.title}</p>
          <p className="card-advance__msg-text">{msg.text}</p>
          {state === 'activatedService' ? <Button style="text" label="En savoir plus" onClick={onAction} /> : <Button label="Créditer" fullWidth onClick={onAction} />}
        </div>
      )}
    </section>
  );
};
