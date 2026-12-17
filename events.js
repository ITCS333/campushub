export function makeFilter(category) {
  return (event) => event.category === category;
}

export function makeMinSeats(min) {
  return (event) => event.seats >= min;
}

export function titles(events) {
  return events.map((event) => event.title);
}
