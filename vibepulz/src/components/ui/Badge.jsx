import '../../styles/components/Badge.css';

/**
 * Yellow pill badge used above section headings.
 */
export default function Badge({ children, className = '' }) {
  const classes = ['badge', className].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
}
