const events = [
  { id: 1, title: "Robotics Night", category: "tech", date: "2027-02-09", room: "S40-021", seats: 3 },
  { id: 2, title: "Photography Walk", category: "arts", date: "2027-02-11", room: "Main Gate", seats: 0 },
  { id: 3, title: "Football Final", category: "sport", date: "2027-02-15", room: "Sports Hall", seats: 12 },
  { id: 4, title: "Poetry Evening", category: "arts", date: "2027-02-17", room: "Library Hall", seats: 1 },
  { id: 5, title: "Web Security Talk", category: "tech", date: "2027-02-22", room: "S40-2050", seats: 0 }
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
