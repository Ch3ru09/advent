import fs from "fs";

const base = 2026;

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  let possible = new Set([base]);

  data = data.split("\r\n").map(line => line.split(" "));
  for (let i = data.length - 1; i >= 0; i--) {
    const row = data[i];

    const newValues = new Set();
    for (let route of possible.values()) {
      let newValue = 0;
      if (row[3] == "-") {
        newValue = Number(row[2]) - route;
      }
      if (row[3] == "+") {
        newValue = route - Number(row[4]);
      }

      if (!row[5] || (row[7] == ">" ? route > row[8] : route < row[8])) {
        possible.delete(route);
      }

      if (newValue != route && row[5] && !(row[7] == ">" ? newValue > row[8] : newValue < row[8])) {
        continue;
      };

      newValues.add(newValue);
    }

    possible = possible.union(newValues);
    // if (i == data.length - 3) break;
  }


  console.log(possible.size);

});