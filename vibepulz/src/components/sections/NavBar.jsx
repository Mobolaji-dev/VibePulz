import Button from '../ui/Button';
import '../../styles/sections/NavBar.css';

/**
 * Top navigation bar with brand logo placeholder, section anchor links, and primary app CTA.
 */
export default function NavBar() {
  return (
    <header id="top" className="navbar">
      <div className="navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="VibePulz home">
          <span className="navbar__logo-placeholder" aria-hidden="true">
            logo
          </span>
          <span className="navbar__wordmark">VibePulz</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <a href="#how-it-works" className="navbar__link">
            How it works
          </a>
          <a href="#events" className="navbar__link">
            Events
          </a>
          <Button variant="primary" href="#" className="navbar__cta">
            Get the App
          </Button>
        </nav>
      </div>
    </header>
  );
}
