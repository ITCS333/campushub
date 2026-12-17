const events = [
  { title: "Robotics Night", category: "tech" },
  { title: "Photography Walk", category: "arts" }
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
