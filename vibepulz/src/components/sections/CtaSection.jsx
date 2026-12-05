import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import '../../styles/sections/CtaSection.css';

/**
 * Dark-green conversion band with app store download links.
 */
export default function CtaSection() {
  return (
    <section className="cta" aria-labelledby="cta-heading">
      <div className="container cta__inner">
        <Reveal delay={0}>
          <h2 id="cta-heading" className="cta__title">
            <span className="cta__title-line">Your next event is</span>
            <span className="cta__title-line">waiting.</span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="cta__subtitle">
            Download VibePulz and find the vibe on your campus
          </p>
        </Reveal>

        <Reveal delay={200} className="cta__actions-wrap">
          <div className="cta__actions">
            <Button variant="yellow" href="#" className="cta__btn">
              Get in on Google Play
            </Button>
            <Button variant="light" href="#" className="cta__btn">
              Download on the App Store
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
