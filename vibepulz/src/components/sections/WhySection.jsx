import Reveal from '../ui/Reveal';
import '../../styles/sections/WhySection.css';

const WHY_ITEMS = [
  {
    id: 'instant-confirmation',
    title: 'Instant confirmation',
    description:
      'The moment you pay, your ticket is in the app. No waiting on a transfer alert.',
  },
  {
    id: 'one-code',
    title: 'One code per ticket',
    description:
      'Every ticket has its own entry code, so you are not relying on a screenshot.',
  },
  {
    id: 'clear-status',
    title: 'Clear status',
    description:
      'Your ticket says Valid or Used in plain words, readable even in low light.',
  },
];

/**
 * Value proposition section highlighting ticket reliability at the venue gate.
 */
export default function WhySection() {
  return (
    <section className="why" aria-labelledby="why-heading">
      <div className="container">
        <Reveal className="why__header">
          <h2 id="why-heading" className="why__title">
            Why VibePulz?
          </h2>
          <p className="why__subtitle">A ticket you can trust at the gate.</p>
        </Reveal>

        <div className="why__grid">
          {WHY_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <div className="why-item">
                <h3 className="why-item__title">{item.title}</h3>
                <p className="why-item__description">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
