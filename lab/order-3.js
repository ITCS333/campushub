function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadSeats(id) {
  await wait(50);
  if (id === 2) {
    throw new Error("Event 2 was not found");
  }
  return 10;
}

async function main() {
  try {
    console.log("seats", await loadSeats(1));
    console.log("seats", await loadSeats(2));
    console.log("after the second call");
  } catch (error) {
    console.log("caught:", error.message);
  }
  console.log("done");
}

main();
console.log("main() returned");
