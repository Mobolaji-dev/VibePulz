import Badge from '../ui/Badge';
import Reveal from '../ui/Reveal';
import '../../styles/sections/ProcessSection.css';

const PROCESS_STEPS = [
  {
    number: '1',
    title: 'Discover',
    description:
      'Browse everything happening on campus this week and filter by day, price, or type.',
  },
  {
    number: '2',
    title: 'Get your ticket',
    description:
      'Pick your ticket, see the full price up front, pay, and get confirmation straight away.',
  },
  {
    number: '3',
    title: 'Walk in',
    description:
      'Show your entry code at the gate. It is clear, quick to read, and shows whether it is valid.',
  },
];

/**
 * Three-step process section explaining how students discover, buy, and enter events.
 */
export default function ProcessSection() {
  return (
    <section
      id="how-it-works"
      className="process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <Reveal className="process__header">
          <div className="process__badge-wrap">
            <Badge>How it works</Badge>
          </div>
          <h2 id="process-heading" className="process__title">
            The Process
          </h2>
          <p className="process__subtitle">Three steps. No screenshots.</p>
        </Reveal>

        <div className="process__grid">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 100}
              className="process__card-reveal"
            >
              <article className="process-card">
                <span className="process-card__number" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="process-card__title">{step.title}</h3>
                <p className="process-card__description">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
