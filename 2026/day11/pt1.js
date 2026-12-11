import fs from "fs";

const base = 2026;

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  let acc = base;

  data = data.split("\r\n").forEach((row) => {
    row = row.split(" ");

    if (row[5] && !(row[7] == ">" ? acc > Number(row[8]) : acc < Number(row[8]))) return;

    if (row[3] == "-") {
      acc = Number(row[2]) - acc;
      return;
    }
    if (row[3] == "+") {
      acc = Number(row[4]) + acc;
      return;
    }
  });

  console.log(acc);
});

// * 15206733