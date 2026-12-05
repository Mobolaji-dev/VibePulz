/**
 * Sample weekly campus events displayed in EventsSection.
 * `type` drives chip filtering independently from visible tag text.
 */
export const EVENT_FILTERS = [
  { label: 'This week', value: 'all' },
  { label: 'Free', value: 'free' },
  { label: 'Parties', value: 'party' },
  { label: 'Talks', value: 'talk' },
];

export const EVENTS = [
  {
    id: 'matric-night',
    title: 'Matric Night',
    date: 'Sat 24, Oct.',
    price: 'From ₦2,000',
    tag: 'Party',
    type: 'party',
    isFree: false,
    poster: '/assets/poster-matric-night.jpg',
    posterSrc: null,
    posterAlt: 'Poster for Matric Night',
  },
  {
    id: 'build-in-public',
    title: 'Build in public',
    date: 'Wed 28, Nov.',
    price: 'Free',
    tag: 'Talk',
    type: 'talk',
    isFree: true,
    poster: '/assets/poster-build-in-public.jpg',
    posterSrc: null,
    posterAlt: 'Poster for Build in public',
  },
  {
    id: 'dinner-night',
    title: 'Dinner night',
    date: 'Tue 17, Dec.',
    price: 'From ₦5,000',
    tag: 'Social',
    type: 'social',
    isFree: false,
    poster: '/assets/poster-dinner-night.jpg',
    posterSrc: null,
    posterAlt: 'Poster for Dinner night',
  },
];

/**
 * Filters events by selected chip value without relying on visible tag labels.
 */
export function filterEvents(events, filterValue) {
  if (filterValue === 'all') {
    return events;
  }

  if (filterValue === 'free') {
    return events.filter((event) => event.type === 'free' || event.isFree);
  }

  return events.filter((event) => event.type === filterValue);
}
