export const API_URL = "http://127.0.0.1:3000";

export function eventsUrl(query) {
  const params = new URLSearchParams({
    q: query.text,
    category: query.category,
    seats: query.seats
  });
  return `${API_URL}/events?${params}`;
}
