import type { ChangeEvent } from 'react';
import '../../tokens.css';
import './Address.css';
import { Card } from '../Card/Card';
import { TextField } from '../TextField/TextField';

export interface AddressProps {
  /** Title of the block (the Card on top). */
  title?: string;
  /** Field label. */
  label?: string;
  /** Address typed by the user. Empty = Figma `State=Empty`, filled = `State=Filled`. */
  value?: string;
  /** Error message under the field. */
  error?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
}

/** A Card title followed by an address TextField (Figma molecule `Address`). */
export const Address = ({ title = 'Adresse de livraison', label = 'Adresse', value, error, onChange }: AddressProps) => (
  <div className="address">
    <Card label={title} inactive />
    <TextField label={label} value={value} error={error} autoComplete="street-address" onChange={(e) => onChange?.(e.target.value, e)} />
  </div>
);
