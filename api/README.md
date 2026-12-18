# The CampusHub API contract

Start the API with `npm run api`. It listens on `http://127.0.0.1:3000` and keeps its
data in memory: stopping the server puts every seat back.

Every answer is JSON. The server waits on purpose before it answers a search:
0.1 s, plus 0.2 s for each event that matches.

## GET /events

A filtered page of events, in date order.

| Parameter | Meaning | Default |
|---|---|---|
| `q` | Text that the title must contain (case does not matter) | all titles |
| `category` | `arts`, `sport` or `tech` | all categories |
| `seats` | At least this many free seats, 0 to 1000 | `0` |
| `page` | Which page, from 1 | `1` |
| `limit` | Events per page, 1 to 50 | `20` |

```
GET /events?category=arts&limit=2

200 OK
{
  "items": [
    { "id": 2, "title": "Photography Walk", "category": "arts",
      "date": "2027-02-11", "room": "Main Gate", "seats": 0 },
    { "id": 4, "title": "Poetry Evening", "category": "arts",
      "date": "2027-02-17", "room": "Library Hall", "seats": 1 }
  ],
  "page": 1,
  "limit": 2,
  "total": 4
}
```

`total` counts every matching event, not only the events on this page.

## GET /events/{id}

One event, or `404` with the code `not_found`.

## POST /events/{id}/registrations

Takes one seat of the event for a student.

```
POST /events/4/registrations
Content-Type: application/json

{ "studentId": "202312345" }
```

| Status | When | Body |
|---|---|---|
| `201 Created` | The seat is taken for this student | `{ "id": 1, "eventId": 4, "studentId": "202312345" }` |
| `200 OK` | This student was already registered: nothing changes | the existing registration |
| `400 Bad Request` | The body is not JSON, or `studentId` is not 9 digits | error |
| `404 Not Found` | There is no such event | error |
| `409 Conflict` | The event has no free seats | error |

Sending the same registration again is safe: the student still has one seat.

## Errors

Every error has the same shape. `code` is for programs, `message` is for people, and
`field` names the input that is wrong, if there is one.

```
GET /events?seats=-1

400 Bad Request
{
  "error": {
    "code": "invalid_query",
    "message": "seats must be a whole number from 0 to 1000.",
    "field": "seats"
  }
}
```

| Code | Status |
|---|---|
| `invalid_query` | 400 |
| `invalid_body` | 400 |
| `not_found` | 404 |
| `event_full` | 409 |
| `too_large` | 413 |
| `server_error` | 500 |

## Origins

A page may only read the answers if its origin is in `ALLOWED_ORIGINS`, at the top of
`server.js` (CORS). The server prints the list when it starts.
