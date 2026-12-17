const events = [
  { id: 1, title: "Robotics Night", category: "tech", seats: 3 },
  { id: 2, title: "Photography Walk", category: "arts", seats: 0 },
  { id: 3, title: "Football Final", category: "sport", seats: 12 },
  { id: 4, title: "Poetry Evening", category: "arts", seats: 5 },
  { id: 5, title: "Web Security Talk", category: "tech", seats: 0 }
];

export function loadEvents() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (location.hash === "#fail") {
        reject(new Error("Could not load the events"));
      } else {
        resolve(events);
      }
    }, 1500);
  });
}
