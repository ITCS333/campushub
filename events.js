export function makeFilter(category) {
  return (event) => event.category === category;
}

export function makeMinSeats(min) {
  return (event) => event.seats >= min;
}

export function titles(events) {
  return events.map((event) => event.title);
}

export function makeSearch(text, category) {
  const wanted = text.trim().toLowerCase();
  return (event) =>
    event.title.toLowerCase().includes(wanted) &&
    (category === "" || event.category === category);
}

export function searchEvents(events, query) {
  const matches = makeSearch(query.text, query.category);
  const enough = makeMinSeats(query.seats);
  return events.filter((event) => matches(event) && enough(event));
}

export function seatsText(seats) {
  if (seats === 0) {
    return "Full";
  }
  if (seats === 1) {
    return "1 seat left";
  }
  return `${seats} seats left`;
}

export function statusText(status, count) {
  if (status === "loading") {
    return "Loading events...";
  }
  if (status === "failed") {
    return "Could not load the events. Reload the page to try again.";
  }
  if (count === 0) {
    return "No events match your search.";
  }
  return count === 1 ? "1 event" : `${count} events`;
}
