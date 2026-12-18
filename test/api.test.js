import test from "node:test";
import assert from "node:assert/strict";
import { eventsUrl } from "../api.js";

test("eventsUrl puts the search into the query string", () => {
  const url = eventsUrl({ text: "night", category: "tech", seats: 2 });
  assert.equal(url, "http://127.0.0.1:3000/events?q=night&category=tech&seats=2");
});

test("eventsUrl sends empty values for an empty search", () => {
  const url = eventsUrl({ text: "", category: "", seats: 0 });
  assert.equal(url, "http://127.0.0.1:3000/events?q=&category=&seats=0");
});

test("eventsUrl encodes spaces and the & sign", () => {
  const url = eventsUrl({ text: "art & music", category: "", seats: 0 });
  assert.equal(url, "http://127.0.0.1:3000/events?q=art+%26+music&category=&seats=0");
});
