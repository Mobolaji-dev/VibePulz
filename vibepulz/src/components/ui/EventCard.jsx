import '../../styles/components/EventCard.css';

/**
 * Event card displaying a 3:2 poster (or labeled placeholder), category tag, title, date, and price.
 */
export default function EventCard({ event, isFilterTransition = false }) {
  const posterFilename = event.poster.split('/').pop();
  const cardClasses = [
    'event-card',
    isFilterTransition ? 'event-card--filter-enter' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses}>
      <div className="event-card__media">
        {event.posterSrc ? (
          <img
            src={event.posterSrc}
            alt={event.posterAlt}
            width={600}
            height={400}
            loading="lazy"
            className="event-card__poster"
          />
        ) : (
          <div
            className="event-card__poster-placeholder"
            role="img"
            aria-label={event.posterAlt}
          >
            <span className="event-card__poster-title">{event.title}</span>
            <span className="event-card__poster-file">{posterFilename}</span>
          </div>
        )}
      </div>

      <div className="event-card__body">
        <span className="event-card__tag">{event.tag}</span>
        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__date">{event.date}</p>
        <p className="event-card__price">{event.price}</p>
      </div>
    </article>
  );
}
