import { useInView } from '../../hooks/useInView';
import './Reveal.css';

/**
 * Wraps section content below the hero to fade upward once when scrolled into view.
 */
export default function Reveal({
  children,
  delay = 0,
  as = 'div',
  className = '',
}) {
  const [ref, isVisible] = useInView();

  // Clamp stagger delay between 0ms and 300ms in 100ms increments
  const clampedDelay = Math.min(Math.max(Number(delay) || 0, 0), 300);
  const Tag = as;
  const classes = ['reveal', isVisible ? 'is-visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ '--reveal-delay': `${clampedDelay}ms` }}
    >
      {children}
    </Tag>
  );
}
