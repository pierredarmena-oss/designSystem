import { useEffect, useId, useRef } from 'react';
import '../../tokens.css';
import './Modal.css';
import { Button } from '../Button/Button';

export interface ModalProps {
  /** Question or statement, short (Figma `Title`). */
  title: string;
  /** One or two sentences that explain the consequence (Figma `Text`). */
  text?: string;
  /** Main action, on the right (primary button), e.g. "Delete". */
  confirmLabel: string;
  /** Way out, on the left (secondary button), e.g. "Cancel". */
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  /** Shows the dark overlay behind and centers the modal on the screen. Off in the docs, on in an app. */
  overlay?: boolean;
}

export const Modal = ({ title, text, confirmLabel, cancelLabel = 'Annuler', onConfirm, onCancel, overlay = false }: ModalProps) => {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  // Escape closes; the focus goes into the modal when it opens.
  useEffect(() => {
    if (!overlay) return;
    ref.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') onCancel?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [overlay, onCancel]);

  const box = (
    <div ref={ref} className="modal" role={overlay ? 'dialog' : 'group'} aria-modal={overlay || undefined} aria-labelledby={`${id}-title`} aria-describedby={text ? `${id}-text` : undefined}>
      <div className="modal__text">
        <h2 id={`${id}-title`} className="modal__title">{title}</h2>
        {text && <p id={`${id}-text`} className="modal__body">{text}</p>}
      </div>
      <div className="modal__buttons">
        <Button style="secondary" label={cancelLabel} onClick={onCancel} fullWidth />
        <Button style="primary" label={confirmLabel} onClick={onConfirm} fullWidth />
      </div>
    </div>
  );
  // A click on the dark backdrop (not on the box) cancels, like Escape.
  return overlay ? <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onCancel?.(); }}>{box}</div> : box;
};
