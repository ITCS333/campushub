import test from "node:test";
import assert from "node:assert/strict";
import { eventsUrl, fetchEvents } from "../api.js";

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

const query = { text: "", category: "", seats: 0 };

function answer(status, body) {
  return async () => new Response(JSON.stringify(body), { status });
}

test("fetchEvents gives the body of a successful answer", async () => {
  globalThis.fetch = answer(200, { items: [], page: 1, limit: 20, total: 0 });
  const page = await fetchEvents(query);
  assert.deepEqual(page, { items: [], page: 1, limit: 20, total: 0 });
});

test("fetchEvents throws the message of an HTTP error", async () => {
  globalThis.fetch = answer(400, { error: { code: "invalid_query", message: "Wrong seats." } });
  await assert.rejects(fetchEvents(query), { message: "Wrong seats." });
});

test("fetchEvents explains a network failure", async () => {
  globalThis.fetch = async () => {
    throw new TypeError("Failed to fetch");
  };
  await assert.rejects(fetchEvents(query), {
    message: "Could not reach the server. Check your connection, then search again."
  });
});

test("fetchEvents copes with an error page that is not JSON", async () => {
  globalThis.fetch = async () => new Response("<h1>Bad Gateway</h1>", { status: 502 });
  await assert.rejects(fetchEvents(query), {
    message: "The server could not answer (status 502). Try again later."
  });
});
