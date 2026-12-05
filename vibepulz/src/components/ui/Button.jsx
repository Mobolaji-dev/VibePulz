import '../../styles/components/Button.css';

/**
 * Shared button/link control supporting primary, outline, yellow, and light variants.
 * Renders an anchor when `href` is passed, otherwise a native button.
 */
export default function Button({
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ');

  if (href !== undefined) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
