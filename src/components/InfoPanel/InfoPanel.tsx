import type { ReactNode } from 'react';
import '../../tokens.css';
import './InfoPanel.css';

export interface InfoPanelProps {
  /** The message. Can contain an emoji or a short bold part. */
  children: ReactNode;
}

/** A soft grey box with a short piece of information. Not an alert: nothing to do, just to know. */
export const InfoPanel = ({ children }: InfoPanelProps) => <div className="infopanel">{children}</div>;
