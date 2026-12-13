import '../../tokens.css';
import './Toast.css';
import { Check } from '../../icons/Check';
import { Close } from '../../icons/Close';

export interface ToastProps {
  /** Short message, one line, e.g. "Changes saved" (Figma `Text`). */
  message: string;
  /** Result of the action, matching the Figma `State` property (`Falied` in Figma = `failed` here). */
  state?: 'success' | 'failed';
}

/**
 * Brief feedback after an action. The Toast only draws the message: showing it,
 * hiding it after 3 s and positioning it on screen is done by the page.
 */
export const Toast = ({ message, state = 'success' }: ToastProps) => (
  <div className={`toast toast--${state}`} role={state === 'failed' ? 'alert' : 'status'}>
    <span className="toast__icon">{state === 'success' ? <Check /> : <Close />}</span>
    <span className="toast__message">{message}</span>
  </div>
);
