export const API_URL = "http://127.0.0.1:3000";

export function eventsUrl(query) {
  const params = new URLSearchParams({
    q: query.text,
    category: query.category,
    seats: query.seats
  });
  return `${API_URL}/events?${params}`;
}

export async function fetchEvents(query) {
  let response;
  try {
    response = await fetch(eventsUrl(query));
  } catch {
    throw new Error("Could not reach the server. Check your connection, then search again.");
  }
  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }
  return response.json();
}

async function errorMessage(response) {
  try {
    const body = await response.json();
    return body.error.message;
  } catch {
    return `The server could not answer (status ${response.status}). Try again later.`;
  }
}
