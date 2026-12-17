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

function showEvents(artsOnly) {
  list.replaceChildren();
  for (const event of events) {
    if (artsOnly && !isArts(event)) continue;
    const row = document.createElement("li");
    row.textContent = event.title;
    list.append(row);
  }
}

showEvents(false);
button.addEventListener("click", function () {
  showEvents(true);
});
