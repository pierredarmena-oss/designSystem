import '../../tokens.css';
import './DotIndicator.css';

export interface DotIndicatorProps {
  /** Number of dots = number of slides. 2 to 8. */
  total: number;
  /** Index of the current slide, starting at 0. Its dot stretches into a pill. */
  active: number;
  /** Background it sits on, matching the Figma `Bg` property. `brand` on a cream (`bg/brand`) surface. */
  bg?: 'default' | 'brand';
  /** Called with the index of the dot the user clicks. Without it, the dots are only an indicator. */
  onChange?: (index: number) => void;
  /** Name of the carousel, read by screen readers. */
  ariaLabel?: string;
}

export const DotIndicator = ({ total, active, bg = 'default', onChange, ariaLabel = 'Slides' }: DotIndicatorProps) => {
  const dots = Array.from({ length: total }, (_, i) => i);
  const cls = `dot-indicator dot-indicator--${bg}`;

  // Indicator only: the position is read as text, the dots are decorative.
  if (!onChange) {
    return (
      <div className={cls} role="group" aria-label={`${ariaLabel}: ${active + 1} of ${total}`}>
        {dots.map((i) => <span key={i} className={`dot${i === active ? ' dot--active' : ''}`} aria-hidden="true" />)}
      </div>
    );
  }

  // Clickable: one button per slide.
  return (
    <div className={cls} role="group" aria-label={ariaLabel}>
      {dots.map((i) => (
        <button
          key={i}
          type="button"
          className={`dot dot--button${i === active ? ' dot--active' : ''}`}
          aria-label={`Slide ${i + 1} of ${total}`}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => onChange(i)}
        />
      ))}
    </div>
  );
};
