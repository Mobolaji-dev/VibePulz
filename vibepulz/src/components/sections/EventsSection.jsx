import { useState } from 'react';
import { EVENT_FILTERS, EVENTS, filterEvents } from '../../data/events';
import EventCard from '../ui/EventCard';
import Reveal from '../ui/Reveal';
import '../../styles/sections/EventsSection.css';

/**
 * Available campus events section with client-side category chip filtering.
 */
export default function EventsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hasFiltered, setHasFiltered] = useState(false);

  const visibleEvents = filterEvents(EVENTS, activeFilter);

  function handleFilterSelect(filterValue) {
    if (filterValue === activeFilter) {
      return;
    }
    setActiveFilter(filterValue);
    setHasFiltered(true);
  }

  return (
    <section
      id="events"
      className="events"
      aria-labelledby="events-heading"
    >
      <div className="container">
        <Reveal className="events__header">
          <h2 id="events-heading" className="events__title">
            Available Events
          </h2>
          <p className="events__subtitle">What is on this week.</p>

          <div
            className="events__filters"
            role="group"
            aria-label="Filter events"
          >
            {EVENT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.value;
              const chipClasses = [
                'events__chip',
                isSelected ? 'events__chip--active' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={filter.value}
                  type="button"
                  className={chipClasses}
                  aria-pressed={isSelected}
                  onClick={() => handleFilterSelect(filter.value)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {visibleEvents.length === 0 ? (
          <p className="events__empty">No events here yet. Check back soon.</p>
        ) : hasFiltered ? (
          <div key={activeFilter} className="events__grid">
            {visibleEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isFilterTransition
              />
            ))}
          </div>
        ) : (
          <div className="events__grid">
            {visibleEvents.map((event, index) => (
              <Reveal
                key={event.id}
                delay={index * 100}
                className="events__card-reveal"
              >
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
