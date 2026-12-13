import type { ElementType } from 'react';
import '../../tokens.css';
import './Label.css';

export interface LabelProps {
  /** Text of the label (Figma `Text`). Written normally, shown in capitals. */
  text: string;
  /** Space above the label, matching the Figma `Padding` property: 8, 16 or 32 (= 24 above + 8 below). */
  padding?: 8 | 16 | 32;
  /** HTML tag. Use `h2`/`h3` when the label titles a section, so screen readers can jump to it. Default `div`. */
  as?: ElementType;
}

export const Label = ({ text, padding = 16, as: Tag = 'div' }: LabelProps) => (
  <Tag className={`label label--p${padding}`}>{text}</Tag>
);
