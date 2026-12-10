import fs from "fs";
import Queue from "./Queue.js";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  let total = 0;
  const grids = data.split("\r\n\r\n").map((grid) => {
    const robots = [];
    const shelters = [];
    grid = grid.split("\r\n").map((row, y) => {
      return row.split("").map((item, x) => {
        if (item == "@") robots.push([x, y]);
        if (item == "S") shelters.push([x, y]);
        return item;
      });
    });
    return [robots, shelters, grid];
  });

  const counts = grids.map((grid) => {
    let gridCount = 0;
    for (const [robotX, robotY] of grid[0]) {
      const dist = bfs(robotX, robotY, grid[2]);
      gridCount += dist;
    }
    return gridCount;
  });

  console.log(counts.reduce((a, b) => a * b));

});

// * 69670379520

function bfs(startX, startY, grid) {
  const checked = new Set();
  // top, bottom, left, right
  const directions = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const toCheck = new Queue([startX, startY], 0);
  for (let [[squareX, squareY], dist] of toCheck) {
    const distance = dist;
    checked.add(JSON.stringify([squareX, squareY]));
    for (const dir of directions) {
      const newX = squareX + dir[0];
      const newY = squareY + dir[1];
      if (!grid[newY]) continue;
      if (!grid[newY][newX]) continue;
      if (checked.has(JSON.stringify([newX, newY]))) continue;
      if (grid[newY][newX] == "#") continue;
      if (grid[newY][newX] == "S") {
        return distance + 1;
      }
      toCheck.add([newX, newY], distance + 1);
    }
  }
}

