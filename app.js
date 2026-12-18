import { searchEvents, seatsText, statusText } from "./events.js";
import { loadEvents } from "./source.js";

const form = document.querySelector("form");
const message = document.querySelector("#message");
const list = document.querySelector("ul");

const state = {
  events: [],
  status: "loading",
  query: { text: "", category: "" }
};

function makeCard(event) {
  const card = document.createElement("li");
  const title = document.createElement("h2");
  title.textContent = event.title;
  const details = document.createElement("p");
  details.textContent = `${event.date}, ${event.room}`;
  const seats = document.createElement("p");
  seats.textContent = seatsText(event.seats);
  card.append(title, details, seats);
  return card;
}

function render() {
  const shown = searchEvents(state.events, state.query);
  message.textContent = statusText(state.status, shown.length);
  list.replaceChildren(...shown.map(makeCard));
}

form.addEventListener("submit", (submitEvent) => {
  submitEvent.preventDefault();
  const data = new FormData(form);
  state.query = { text: data.get("q"), category: data.get("category") };
  render();
});

async function start() {
  render();
  try {
    state.events = await loadEvents();
    state.status = "ready";
  } catch (error) {
    console.log("caught:", error.message);
    state.status = "failed";
  }
  render();
}

start();
