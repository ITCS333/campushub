import { fetchEvents } from "./api.js";
import { seatsText, statusText } from "./events.js";

const VIEW_KEY = "campushub.view";

const form = document.querySelector("form");
const viewChoice = document.querySelector("fieldset");
const viewInputs = document.querySelectorAll('input[name="view"]');
const message = document.querySelector("#message");
const list = document.querySelector("ul");

function loadView() {
  const saved = localStorage.getItem(VIEW_KEY);
  return saved === "compact" ? "compact" : "detailed";
}

const state = {
  events: [],
  total: 0,
  status: "loading",
  error: "",
  query: { text: "", category: "", seats: 0 },
  view: loadView()
};

function makeCard(event) {
  const card = document.createElement("li");
  card.className = event.seats === 0 ? "card full" : "card";
  const title = document.createElement("h2");
  title.textContent = event.title;
  const details = document.createElement("p");
  details.textContent = `${event.date}, ${event.room}`;
  const seats = document.createElement("p");
  seats.textContent = seatsText(event.seats);
  card.append(title);
  if (state.view === "detailed") {
    card.append(details);
  }
  const register = document.createElement("button");
  register.type = "button";
  register.textContent = "Register";
  register.disabled = event.seats === 0;
  card.append(seats, register);
  return card;
}

function render() {
  for (const input of viewInputs) {
    input.checked = input.value === state.view;
  }
  list.className = state.view;
  list.setAttribute("aria-busy", state.status === "loading");
  if (state.status === "failed") {
    message.textContent = state.error;
  } else {
    message.textContent = statusText(state.status, state.total);
  }
  list.replaceChildren(...state.events.map(makeCard));
}

form.addEventListener("submit", (submitEvent) => {
  submitEvent.preventDefault();
  const data = new FormData(form);
  state.query = {
    text: data.get("q"),
    category: data.get("category"),
    seats: Number(data.get("seats"))
  };
  search();
});

viewChoice.addEventListener("change", (changeEvent) => {
  state.view = changeEvent.target.value;
  localStorage.setItem(VIEW_KEY, state.view);
  render();
});

let lastSearch = 0;

async function search() {
  lastSearch = lastSearch + 1;
  const thisSearch = lastSearch;
  state.status = "loading";
  render();
  try {
    const page = await fetchEvents(state.query);
    if (thisSearch !== lastSearch) {
      return;
    }
    state.events = page.items;
    state.total = page.total;
    state.status = "ready";
  } catch (error) {
    if (thisSearch !== lastSearch) {
      return;
    }
    console.log("caught:", error.message);
    state.events = [];
    state.total = 0;
    state.error = error.message;
    state.status = "failed";
  }
  render();
}

search();
