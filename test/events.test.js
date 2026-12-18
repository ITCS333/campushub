import test from "node:test";
import assert from "node:assert/strict";
import {
  makeFilter,
  makeMinSeats,
  makeSearch,
  searchEvents,
  seatsText,
  statusText,
  titles
} from "../events.js";

const sample = [
  { id: 1, title: "Robotics Night", category: "tech", seats: 3 },
  { id: 2, title: "Photography Walk", category: "arts", seats: 0 },
  { id: 4, title: "Poetry Evening", category: "arts", seats: 5 }
];

test("makeFilter keeps only the chosen category", () => {
  const result = sample.filter(makeFilter("arts"));
  assert.deepEqual(titles(result), ["Photography Walk", "Poetry Evening"]);
});

test("makeFilter gives an empty list for an empty list", () => {
  assert.deepEqual([].filter(makeFilter("arts")), []);
});

test("filter does not change the original array", () => {
  sample.filter(makeFilter("tech"));
  assert.equal(sample.length, 3);
});

test("makeMinSeats counts an event with exactly min seats", () => {
  const result = sample.filter(makeMinSeats(3));
  assert.deepEqual(titles(result), ["Robotics Night", "Poetry Evening"]);
});

test("titles keeps the order of the events", () => {
  assert.deepEqual(titles(sample), ["Robotics Night", "Photography Walk", "Poetry Evening"]);
});

test("makeSearch with empty text and no category keeps every event", () => {
  assert.equal(sample.filter(makeSearch("", "")).length, 3);
});

test("makeSearch ignores case and spaces around the text", () => {
  const result = sample.filter(makeSearch("  NIGHT ", ""));
  assert.deepEqual(titles(result), ["Robotics Night"]);
});

test("makeSearch needs both the text and the category to match", () => {
  assert.deepEqual(sample.filter(makeSearch("night", "arts")), []);
});

test("searchEvents uses the text and the category of the query", () => {
  const result = searchEvents(sample, { text: "o", category: "arts", seats: 0 });
  assert.deepEqual(titles(result), ["Photography Walk", "Poetry Evening"]);
});

test("searchEvents keeps events with at least the wanted seats", () => {
  const result = searchEvents(sample, { text: "", category: "", seats: 3 });
  assert.deepEqual(titles(result), ["Robotics Night", "Poetry Evening"]);
});

test("seatsText says Full when there are no seats", () => {
  assert.equal(seatsText(0), "Full");
});

test("seatsText uses seat, not seats, for one seat", () => {
  assert.equal(seatsText(1), "1 seat left");
});

test("seatsText gives the number of seats", () => {
  assert.equal(seatsText(12), "12 seats left");
});

test("statusText reports loading and failure before counting", () => {
  assert.equal(statusText("loading", 0), "Loading events...");
  assert.equal(statusText("failed", 0), "Could not load the events. Reload the page to try again.");
});

test("statusText says so when nothing matches", () => {
  assert.equal(statusText("ready", 0), "No events match your search.");
});

test("statusText counts one event and many events", () => {
  assert.equal(statusText("ready", 1), "1 event");
  assert.equal(statusText("ready", 3), "3 events");
});
