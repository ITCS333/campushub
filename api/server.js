// The CampusHub API for Week 4. You do not need to change this file.
// In Week 5 you build an API like this one with Express.
import http from "node:http";
import { searchEvents } from "../events.js";

const PORT = 3000;
const ALLOWED_ORIGINS = ["http://127.0.0.1:8080", "http://localhost:8080"];
const CATEGORIES = ["arts", "sport", "tech"];

// The server waits on purpose: 0.1 s, plus 0.2 s for each event that matches.
const WAIT_MS = 100;
const WAIT_PER_MATCH_MS = 200;

const events = [
  { id: 1, title: "Robotics Night", category: "tech", date: "2027-02-09", room: "S40-021", seats: 3 },
  { id: 2, title: "Photography Walk", category: "arts", date: "2027-02-11", room: "Main Gate", seats: 0 },
  { id: 3, title: "Football Final", category: "sport", date: "2027-02-15", room: "Sports Hall", seats: 12 },
  { id: 4, title: "Poetry Evening", category: "arts", date: "2027-02-17", room: "Library Hall", seats: 1 },
  { id: 5, title: "Web Security Talk", category: "tech", date: "2027-02-22", room: "S40-2050", seats: 0 },
  { id: 6, title: "Chess Tournament", category: "sport", date: "2027-02-24", room: "Student Centre", seats: 16 },
  { id: 7, title: "Open Mic Night", category: "arts", date: "2027-03-01", room: "Student Centre", seats: 8 },
  { id: 8, title: "Hackathon Kick-off", category: "tech", date: "2027-03-03", room: "S40-1045", seats: 20 },
  { id: 9, title: "Basketball Friendly", category: "sport", date: "2027-03-05", room: "Sports Hall", seats: 6 },
  { id: 10, title: "Calligraphy Workshop", category: "arts", date: "2027-03-08", room: "S20-110", seats: 4 },
  { id: 11, title: "Cloud Computing Day", category: "tech", date: "2027-03-10", room: "S40-021", seats: 15 },
  { id: 12, title: "Volleyball Night", category: "sport", date: "2027-03-12", room: "Beach Court", seats: 10 }
];

const registrations = [];

class ApiError extends Error {
  constructor(status, code, message, field) {
    super(message);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function wholeNumber(params, name, fallback, min, max) {
  const text = params.get(name);
  if (text === null || text === "") {
    return fallback;
  }
  const value = Number(text);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new ApiError(400, "invalid_query", `${name} must be a whole number from ${min} to ${max}.`, name);
  }
  return value;
}

function readQuery(params) {
  const text = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  if (category !== "" && !CATEGORIES.includes(category)) {
    throw new ApiError(400, "invalid_query", `category must be one of: ${CATEGORIES.join(", ")}.`, "category");
  }
  return {
    text,
    category,
    seats: wholeNumber(params, "seats", 0, 0, 1000),
    page: wholeNumber(params, "page", 1, 1, 1000),
    limit: wholeNumber(params, "limit", 20, 1, 50)
  };
}

function findEvent(id) {
  const event = events.find((item) => String(item.id) === id);
  if (event === undefined) {
    throw new ApiError(404, "not_found", `There is no event with the id ${id}.`);
  }
  return event;
}

async function readJson(request) {
  let text = "";
  for await (const chunk of request) {
    text += chunk;
    if (text.length > 10000) {
      throw new ApiError(413, "too_large", "The request body is too large.");
    }
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(400, "invalid_body", "The request body must be JSON.");
  }
}

async function listEvents(url) {
  const query = readQuery(url.searchParams);
  const found = searchEvents(events, query);
  await wait(WAIT_MS + WAIT_PER_MATCH_MS * found.length);
  const start = (query.page - 1) * query.limit;
  return {
    status: 200,
    body: {
      items: found.slice(start, start + query.limit),
      page: query.page,
      limit: query.limit,
      total: found.length
    }
  };
}

async function register(request, id) {
  const event = findEvent(id);
  const body = await readJson(request);
  const studentId = body === null ? undefined : body.studentId;
  if (typeof studentId !== "string" || !/^[0-9]{9}$/.test(studentId)) {
    throw new ApiError(400, "invalid_body", "studentId must be a string of 9 digits.", "studentId");
  }
  const old = registrations.find((item) => item.eventId === event.id && item.studentId === studentId);
  if (old !== undefined) {
    return { status: 200, body: old };
  }
  if (event.seats === 0) {
    throw new ApiError(409, "event_full", `${event.title} has no free seats.`);
  }
  event.seats = event.seats - 1;
  const registration = { id: registrations.length + 1, eventId: event.id, studentId };
  registrations.push(registration);
  return { status: 201, body: registration };
}

async function route(request, url) {
  const parts = url.pathname.split("/").filter((part) => part !== "");
  const method = request.method;
  if (parts.length === 0 && method === "GET") {
    return { status: 200, body: { name: "CampusHub API", events: "/events" } };
  }
  if (parts[0] === "events" && parts.length === 1 && method === "GET") {
    return listEvents(url);
  }
  if (parts[0] === "events" && parts.length === 2 && method === "GET") {
    return { status: 200, body: findEvent(parts[1]) };
  }
  if (parts[0] === "events" && parts[2] === "registrations" && parts.length === 3 && method === "POST") {
    return register(request, parts[1]);
  }
  throw new ApiError(404, "not_found", `There is nothing at ${method} ${url.pathname}.`);
}

function corsHeaders(origin) {
  if (!ALLOWED_ORIGINS.includes(origin)) {
    return {};
  }
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

const server = http.createServer(async (request, response) => {
  const started = Date.now();
  const url = new URL(request.url, `http://${request.headers.host}`);
  const headers = { ...corsHeaders(request.headers.origin), Vary: "Origin" };
  let status = 204;
  let body = null;

  if (request.method !== "OPTIONS") {
    try {
      const result = await route(request, url);
      status = result.status;
      body = result.body;
    } catch (error) {
      if (!(error instanceof ApiError)) {
        console.error(error);
        error = new ApiError(500, "server_error", "Something went wrong on the server.");
      }
      status = error.status;
      body = { error: { code: error.code, message: error.message } };
      if (error.field !== undefined) {
        body.error.field = error.field;
      }
    }
  }

  if (body === null) {
    response.writeHead(status, headers);
    response.end();
  } else {
    headers["Content-Type"] = "application/json; charset=utf-8";
    headers["Cache-Control"] = "no-store";
    response.writeHead(status, headers);
    response.end(JSON.stringify(body, null, 2));
  }

  const origin = request.headers.origin ?? "none";
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`${request.method} ${request.url} -> ${status} in ${seconds} s, Origin: ${origin}`);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`CampusHub API: http://127.0.0.1:${PORT}/events`);
  console.log(`Pages from these origins may read the answers: ${ALLOWED_ORIGINS.join(", ")}`);
  console.log("Press Ctrl+C to stop.");
});
