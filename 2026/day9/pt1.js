import fs from "fs";
import { generateGrid, propagate } from "./gridFunctions.js";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  const costs = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 };

  const checked = [];

  const grid = data.split("\r\n").map((row, y) => generateGrid(row, y, checked));


  for (let [coordX, coordY] of checked) {
    propagate(coordX, coordY, grid);
  }

  let sum = 0;
  grid.forEach((row, y) => {
    row.forEach((item, x) => {
      if (typeof item != "string") return;
      if (item == "#") return;

      const factor = 1 + y + x * 1000;
      sum += costs[item] * factor;
    });
  });

  console.log(sum);
});

// * 8026956382