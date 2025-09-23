const fs = require("fs");
const path = require("path");

// fs.readFile(path.join(__dirname, "../test-data.txt"), "utf-8", (_, data) => {
fs.readFile(path.join(__dirname, "../data.txt"), "utf-8", (_, data) => {
  let lowest = Number.POSITIVE_INFINITY;
  data = data.split("\n\n").map((l) => l.split("\n"));
  let seeds = data[0][0]
    .split(": ")
    .at(-1)
    .split(" ")
    .map((n) => Number(n));

  data.splice(0, 1);

  data = data.map((map) =>
    map.slice(1, map.length).map((m) => m.split(" ").map((n) => Number(n)))
  );

  function conversion(current, conversionStep) {
    for (let line of data[conversionStep]) {
      if (current < line[1]) continue;
      if (current >= line[1] + line[2]) continue;

      current = line[0] + current - line[1];
      break;
    }

    if (conversionStep + 1 >= data.length) return current;
    return conversion(current, conversionStep + 1);
  }

  seeds.forEach((seed) => {
    lowest = Math.min(conversion(seed, 0), lowest);
  });

  console.log(lowest);
});

// 346433842

