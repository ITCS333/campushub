function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function load(name, ms) {
  console.log("start", name);
  await wait(ms);
  console.log("end", name);
  return name;
}

console.log("1");
const slow = load("slow", 200);
load("fast", 100);
console.log("2", slow instanceof Promise);
slow.then((value) => console.log("then", value));
