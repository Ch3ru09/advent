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

  let temp = [];
  let temp2 = [];
  seeds.forEach((s, i) => {
    temp2.push(s);
    if (i % 2 == 1) {
      temp.push(temp2);
      temp2 = [];
    }
  });
  seeds = temp;

  data.splice(0, 1);

  data = data.map((map) =>
    map.slice(1, map.length).map((m) => m.split(" ").map((n) => Number(n)))
  );

  const store = new Array(data.length).fill({});

  function conversion(current, conversionStep) {
    for (let line of data[conversionStep]) {
      if (current < line[1]) continue;
      if (current >= line[1] + line[2]) continue;

      if (store[conversionStep] && store[conversionStep][current]) {
        current = store[conversionStep][current];
        break;
      }
      store[conversionStep][current] = current = line[0] + current - line[1];
      break;
    }

    if (conversionStep + 1 >= data.length) return current;
    return conversion(current, conversionStep + 1);
  }

  seeds.forEach((seed) => {
    for (let i = seed[0]; i < seed[0] + seed[1]; i++) {
      lowest = Math.min(conversion(i, 0), lowest);
    }
  });

  console.log(lowest);
});

// 346433842

