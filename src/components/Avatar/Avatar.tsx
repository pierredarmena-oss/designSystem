import '../../tokens.css';
import './Avatar.css';
import { Camera } from '../../icons/Camera';

export interface AvatarProps {
  /** Full name of the person or company. Gives the initials, and is read by screen readers. */
  name: string;
  /** What the avatar shows, matching the Figma `kind`: initials, a photo, or a camera button to add a photo. */
  kind?: 'text' | 'image' | 'button';
  /** `md` = 40px (lists, headers), `lg` = 80px (profile screens). */
  size?: 'md' | 'lg';
  /** Photo URL. Needed for `kind="image"`; with `kind="button"` it shows the photo under the camera. */
  src?: string;
  /** `kind="button"` only: called on tap, to open the photo picker. */
  onClick?: () => void;
}

/** "Marie Martin" → "MM", "Noelse" → "N". Max 2 letters. */
export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');

export const Avatar = ({ name, kind = 'text', size = 'md', src, onClick }: AvatarProps) => {
  const cls = `avatar avatar--${size} avatar--${kind}`;

  if (kind === 'button') {
    return (
      <button type="button" className={cls} onClick={onClick} aria-label={`Change the photo of ${name}`}>
        {src && <img className="avatar__img" src={src} alt="" />}
        <span className="avatar__camera"><Camera /></span>
      </button>
    );
  }
  if (kind === 'image' && src) {
    return <img className={cls} src={src} alt={name} />;
  }
  return (
    <span className={cls} role="img" aria-label={name}>
      <span aria-hidden="true">{initials(name)}</span>
    </span>
  );
};
