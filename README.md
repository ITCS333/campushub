# CampusHub

The ITCS333 reference application: a campus event catalog that grows week by week.
Each teaching stage is saved on its own branch, so you can start from any stage or
compare your work with it.

## Week 1 stages

| Branch | What it contains |
|---|---|
| `week-01/01-start` | `index.html` that loads an empty `style.css` and an empty `app.js` |
| `week-01/02-javascript` | The heading, button, list and colours built in `app.js` |
| `week-01/03-html` | The structure moved to `index.html`; `app.js` is empty again |
| `week-01/04-css` | The colours moved to `style.css` |
| `week-01/05-filter` | `app.js` lists the events and the button shows arts events only |

## Week 2 stages

| Branch | What it contains |
|---|---|
| `week-02/01-start` | The Week 1 filter with five events. Each event has an `id` and a number of free `seats` |
| `week-02/02-collections` | The loop is replaced by `filter` and `map` |
| `week-02/03-module` | `events.js` exports `makeFilter`; `app.js` imports it as a module |
| `week-02/04-test` | `package.json` with `npm start` and `npm test`, and the first unit tests in `test/` |
| `week-02/05-async` | `lab/` timing experiments; `source.js` loads the events after a short delay |
| `week-02/06-form-native` | A labelled search form that the browser submits by itself |
| `week-02/07-search` | A `submit` handler reads the form with `FormData` and filters the list |

## Week 3 stages

| Branch | What it contains |
|---|---|
| `week-03/01-start` | The Week 2 search. Each event also has a `date` and a `room`, and Poetry Evening has one seat left |
| `week-03/02-state` | One `state` object and one `render` function draw event cards and a status message |
| `week-03/03-storage` | A "Details / Titles only" choice that is saved in `localStorage` |
| `week-03/04-layout` | Box model and Flexbox styles, visible focus, selected and full states, and a Register button |
| `week-03/05-responsive` | A Grid of cards, a phone layout, a free-seats field with validation, and a status message for screen readers. Keep it for Week 9 |

## Week 4 stages

| Branch | What it contains |
|---|---|
| `week-04/01-start` | The Week 3 page and a supplied API in `api/` (`npm run api`). Its contract is in `api/README.md` |
| `week-04/02-contract` | `api.js` builds the `GET /events` address for a search with `URLSearchParams` |
| `week-04/03-fetch` | The page loads its events from the API with `fetch`, and tells HTTP errors from network failures. `source.js` is gone |
| `week-04/04-latest` | A slow, older answer can no longer replace the answer to a newer search |
| `week-04/05-cors` | The API also lets `http://localhost:8080` read its answers |

`main` always points to the latest stage.

## Get the code

```
git clone --branch week-01/01-start REPOSITORY_URL campushub
cd campushub
```

## Run it

You need Node.js (LTS). In the folder that contains `index.html`:

```
npx http-server . -a 127.0.0.1 -p 8080 -c-1
```

Open <http://127.0.0.1:8080/index.html>. Press Ctrl+C in the terminal to stop the server.
Do not double-click `index.html`: a `file:` address does not use the server.

From `week-02/04-test` onwards, `npm start` runs the same server command and `npm test`
runs the unit tests.

From `week-04/01-start` onwards, run `npm run api` in a second terminal. It starts the
CampusHub API on <http://127.0.0.1:3000/events>.

## Compare your work with a stage

These commands do not change your files.

```
git fetch origin
git branch --remotes
git diff -w origin/week-01/02-javascript
git diff origin/week-01/03-html origin/week-01/04-css
```

No output from `git diff` means there are no differences. Press `q` if Git shows a long list.

## Start again from a stage

Commit or copy your own work first. Then clone the stage into a new folder:

```
git clone --branch week-01/05-filter REPOSITORY_URL campushub-stage
```
