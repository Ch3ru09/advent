import fs from "fs";

const allTraces = new Set(["|", "-", "F", "7", "L", "J"]);

fs.readFile("./test-data.txt", "utf8", (_err, data) => {
  const costs = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 };

  const grid = data.split("\r\n").map((row, y) => {
    return row.split("").map((item, x) => {
      if (x == 0) {
        if (y == 0) {
          return "F";
        }
        if (y == row.length - 1) {
          return "L";
        }
      }
      if (x == row.length - 1) {
        if (y == 0) {
          return "7";
        }
        if (y == row.length - 1) {
          return "J";
        }
      }

      switch (item) {
        case "#":
          return "#";
        case ".":
          return new Set(allTraces);
        default:
          return item;
      }
    });
  });

  while (true) {
    let noChange = true;

    grid.forEach((row, y) => {
      row.forEach((item, x) => {
        if (typeof item == "string") return;

        noChange = checkCompatibility(x, y, item, grid);
      });
    });

    if (noChange) break;
  }
  console.log(grid);

});

function checkCompatibility(x, y, item, grid) {
  const possible = item;
  let noChange = true;

  if (!checkAbove(x, y, grid) && possible.has("L") && possible.has("J") && possible.has("|")) {
    possible.delete("L");
    possible.delete("J");
    possible.delete("|");
    noChange = false;
  }
  if (!checkBelow(x, y, grid) && possible.has("F") && possible.has("7") && possible.has("|")) {
    possible.delete("F");
    possible.delete("7");
    possible.delete("|");
    noChange = false;
  }
  if (!checkLeft(x, y, grid) && possible.has("-") && possible.has("J") && possible.has("J")) {
    possible.delete("-");
    possible.delete("7");
    possible.delete("J");
    noChange = false;
  }
  if (!checkRight(x, y, grid) && possible.has("-") && possible.has("F") && possible.has("L")) {
    possible.delete("-");
    possible.delete("F");
    possible.delete("L");
    noChange = false;
  }

  if (possible.size <= 1) {
    grid[y][x] = possible.values().next().value;
  }

  return noChange;
}

function checkAbove(x, y, grid) {
  if (!grid[y - 1]) return false;

  const above = grid[y - 1][x];
  if (typeof above != "string") return true;

  if (["F", "|", "7"].includes(above)) {
    return true;
  }
  return false;
}

function checkBelow(x, y, grid) {
  if (!grid[y + 1]) return false;

  const below = grid[y + 1][x];
  if (typeof below != "string") return true;

  if (["J", "|", "L"].includes(below)) {
    return true;
  }
  return false;
}

function checkLeft(x, y, grid) {
  if (!grid[y][x - 1]) return false;

  const left = grid[y][x - 1];
  if (typeof left != "string") return true;
  if (["-", "F", "L"].includes(left)) {
    return true;
  }
  return false;
}

function checkRight(x, y, grid) {
  if (!grid[y][x + 1]) return false;

  const right = grid[y][x + 1];
  if (typeof right != "string") return true;
  if (["J", "-", "7"].includes(right)) {
    return true;
  }
  return false;
}
