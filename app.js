import { makeSearch } from "./events.js";
import { loadEvents } from "./source.js";

const form = document.querySelector("form");
const list = document.querySelector("ul");
let events = [];

function makeRow(event) {
  const row = document.createElement("li");
  row.textContent = event.title;
  return row;
}

function showEvents(shown) {
  list.replaceChildren(...shown.map(makeRow));
}

form.addEventListener("submit", (submitEvent) => {
  submitEvent.preventDefault();
  const data = new FormData(form);
  const matches = makeSearch(data.get("q"), data.get("category"));
  showEvents(events.filter(matches));
});

async function start() {
  try {
    events = await loadEvents();
    console.log("loaded", events.length, "events");
    showEvents(events);
  } catch (error) {
    console.log("caught:", error.message);
  }
}

start();
console.log("start() returned");
