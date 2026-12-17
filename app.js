const events = [
  { id: 1, title: "Robotics Night", category: "tech", seats: 3 },
  { id: 2, title: "Photography Walk", category: "arts", seats: 0 },
  { id: 3, title: "Football Final", category: "sport", seats: 12 },
  { id: 4, title: "Poetry Evening", category: "arts", seats: 5 },
  { id: 5, title: "Web Security Talk", category: "tech", seats: 0 }
];

function makeFilter(category) {
  return function (event) {
    return event.category === category;
  };
}

const isArts = makeFilter("arts");
const list = document.querySelector("ul");
const button = document.querySelector("button");

function makeRow(event) {
  const row = document.createElement("li");
  row.textContent = event.title;
  return row;
}

function showEvents(artsOnly) {
  const shown = artsOnly ? events.filter(isArts) : events;
  list.replaceChildren(...shown.map(makeRow));
}

showEvents(false);
button.addEventListener("click", () => showEvents(true));
