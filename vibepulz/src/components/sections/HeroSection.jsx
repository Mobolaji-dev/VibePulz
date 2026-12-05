import Badge from '../ui/Badge';
import Button from '../ui/Button';
import '../../styles/sections/HeroSection.css';

const SAMPLE_TICKETS = [
  {
    id: 'matric-night',
    variant: 'back',
    title: 'Matric Night',
    date: 'Sat 24, Oct.',
    price: 'From ₦2,000',
    venue: 'Amphitheatre',
    qrLabel: 'qr-1.svg',
  },
  {
    id: 'dinner-night',
    variant: 'front',
    title: 'Dinner night',
    date: 'Tue 17, Dec.',
    price: 'From ₦5,000',
    venue: 'Fajuyi Hall',
    qrLabel: 'qr-2.svg',
  },
];

/**
 * Hero section with staggered load-in headline, action buttons, and overlapping ticket cards.
 */
export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge-wrap hero-enter" style={{ '--enter-delay': '0ms' }}>
            <Badge>Campus Events all in one place</Badge>
          </div>

          <h1 id="hero-heading" className="hero__title">
            <span
              className="hero__title-line hero-enter"
              style={{ '--enter-delay': '100ms' }}
            >
              Like the Vibe?
            </span>
            <span
              className="hero__title-line hero__title-line--accent hero-enter"
              style={{ '--enter-delay': '200ms' }}
            >
              Get In
            </span>
          </h1>

          <p
            className="hero__description hero-enter"
            style={{ '--enter-delay': '350ms' }}
          >
            See what is happening on campus this week, grab your ticket in a few
            taps, and walk straight through the gate.
          </p>

          <div
            className="hero__actions hero-enter"
            style={{ '--enter-delay': '450ms' }}
          >
            <Button variant="primary" href="#" className="hero__btn-primary">
              Get the app
            </Button>
            <Button variant="outline" href="#events">
              Browse this week’s events
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__tickets-entrance">
            <div className="hero__tickets-float">
              <div className="ticket-stage">
                <div className="ticket-stack">
                  {SAMPLE_TICKETS.map((ticket) => (
                    <article
                      key={ticket.id}
                      className={`ticket-card ticket-card--${ticket.variant}`}
                    >
                      <div className="ticket-card__main">
                        <span className="ticket-card__pill">Ticket</span>
                        <h2 className="ticket-card__title">{ticket.title}</h2>
                        <p className="ticket-card__date">{ticket.date}</p>
                        <div className="ticket-card__strip">
                          <span className="ticket-card__price">{ticket.price}</span>
                          <span className="ticket-card__divider" />
                          <span className="ticket-card__venue">{ticket.venue}</span>
                        </div>
                      </div>

                      <div className="ticket-card__qr-box">
                        <span className="ticket-card__qr-placeholder">
                          QR
                          <span>{ticket.qrLabel}</span>
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
