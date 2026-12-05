import '../../styles/sections/Footer.css';

/**
 * Static disclaimer footer at the bottom of the landing page.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          VibePulz is a concept project. Events, dates, and prices shown are
          sample content.
        </p>
      </div>
    </footer>
  );
}
