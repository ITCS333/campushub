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
