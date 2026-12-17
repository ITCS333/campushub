import { makeFilter } from "./events.js";
import { loadEvents } from "./source.js";

const isArts = makeFilter("arts");
const list = document.querySelector("ul");
const button = document.querySelector("button");
let events = [];

function makeRow(event) {
  const row = document.createElement("li");
  row.textContent = event.title;
  return row;
}

function showEvents(artsOnly) {
  const shown = artsOnly ? events.filter(isArts) : events;
  list.replaceChildren(...shown.map(makeRow));
}

async function start() {
  try {
    events = await loadEvents();
    console.log("loaded", events.length, "events");
    showEvents(false);
  } catch (error) {
    console.log("caught:", error.message);
  }
}

start();
console.log("start() returned");
button.addEventListener("click", () => showEvents(true));
