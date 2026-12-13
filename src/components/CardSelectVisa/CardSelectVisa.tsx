import { useId, useState } from 'react';
import '../../tokens.css';
import './CardSelectVisa.css';
import { ChevronDown } from '../../icons/ChevronDown';
import { Plus } from '../../icons/Plus';
import { ItemVisa, type ItemVisaProps } from '../ItemVisa/ItemVisa';
import { Button } from '../Button/Button';

export type SavedCard = Pick<ItemVisaProps, 'brand' | 'last4' | 'holder' | 'expiry'>;

export interface CardSelectVisaProps {
  /** Saved cards. */
  cards: SavedCard[];
  /** Index of the selected card. */
  selected?: number;
  /** Figma `Open`: list of the other cards shown (controlled). Leave empty to let the component handle it. */
  open?: boolean;
  /** Figma `Disabled=True`: payment card can't be changed. */
  disabled?: boolean;
  /** Label of the add button at the bottom of the list. */
  addLabel?: string;
  onChange?: (index: number) => void;
  /** Called by the add button. Hidden when empty. */
  onAdd?: () => void;
}

/** Choose which saved bank card pays: shows the selected card, opens to the others and "add a card". */
export const CardSelectVisa = ({ cards, selected = 0, open: openProp, disabled = false, addLabel = 'Ajouter une carte', onChange, onAdd }: CardSelectVisaProps) => {
  const [openState, setOpenState] = useState(false);
  const open = (openProp ?? openState) && !disabled;
  const id = useId();
  const current = cards[selected];
  return (
    <div className={`card-select-visa${open ? ' card-select-visa--open' : ''}${disabled ? ' card-select-visa--disabled' : ''}`}>
      <button type="button" className="card-select-visa__trigger" aria-expanded={open} aria-controls={`${id}-list`} disabled={disabled} onClick={() => setOpenState(!open)}>
        {current && <ItemVisa {...current} />}
        {!disabled && <span className="card-select-visa__chevron"><ChevronDown /></span>}
      </button>
      {open && (
        <div className="card-select-visa__list" role="listbox" id={`${id}-list`} aria-label="Cartes enregistrées">
          {cards.map((c, i) => (
            <ItemVisa key={i} {...c} role="option" focused={i === selected} onClick={() => { onChange?.(i); setOpenState(false); }} />
          ))}
          {onAdd && <div className="card-select-visa__add"><Button style="text" label={addLabel} prefixIcon={<Plus />} onClick={onAdd} /></div>}
        </div>
      )}
    </div>
  );
};
