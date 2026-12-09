import fs from "fs";

const allTraces = new Set(["|", "-", "F", "7", "L", "J"]);

fs.readFile("./test-data.txt", "utf8", (_err, data) => {
  const costs = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 };

  const checked = [];

  const grid = data.split("\r\n").map((row, y) => {
    return row.split("").map((item, x) => {
      if (x == 0) {
        if (y == 0) {
          checked.push([x, y]);
          return "F";
        }
        if (y == row.length - 1) {
          checked.push([x, y]);
          return "L";
        }
      }
      if (x == row.length - 1) {
        if (y == 0) {
          checked.push([x, y]);
          return "7";
        }
        if (y == row.length - 1) {
          checked.push([x, y]);
          return "J";
        }
      }

      switch (item) {
        case ".":
          const create = new Set(allTraces);
          if (y == 0) {
            create.diffe;
          }
          return;
        default:
          checked.push([x, y]);
          return item;
      }
    });
  });

  for (let [coordX, coordY] of checked) {
    propagate(coordX, coordY, grid);
  }

  console.log(grid);
});

function propagate(x, y, grid) {
  const item = grid[y][x];
  if (typeof item != "string") return;
  let top, bottom, left, right;

  switch (item) {
    case "F":
      [top, bottom, left, right] = [
        new Set(["|", "F", "7"]),
        new Set(["-", "F", "7"]),
        new Set(["-", "F", "L"]),
        new Set(["|", "F", "L"])
      ];
      break;
    case "7":
      [top, bottom, left, right] = [
        new Set(["|", "F", "7"]),
        new Set(["-", "F", "7"]),
        new Set(["|", "J", "7"]),
        new Set(["-", "J", "7"]),
      ];
      break;
    case "L":
      [top, bottom, left, right] = [
        new Set(["-", "L", "J"]),
        new Set(["|", "L", "J"]),
        new Set(["-", "L", "F"]),
        new Set(["|", "L", "F"]),
      ];
      break;
    case "J":
      [top, bottom, left, right] = [
        new Set(["-", "L", "J"]),
        new Set(["|", "L", "J"]),
        new Set(["|", "7", "J"]),
        new Set(["-", "7", "J"]),
      ];
      break;
    case "|":
      [top, bottom, left, right] = [
        new Set(["-", "L", "J"]),
        new Set(["-", "7", "F"]),
        new Set(["-", "F", "L"]),
        new Set(["-", "7", "J"]),
      ];
      break;
    case "-":
      [top, bottom, left, right] = [
        new Set(["|", "7", "F"]),
        new Set(["|", "L", "J"]),
        new Set(["|", "7", "J"]),
        new Set(["|", "F", "L"]),
      ];
      break;
    case "#":
      [top, bottom, left, right] = [
        new Set(["|", "7", "F"]),
        new Set(["|", "L", "J"]),
        new Set(["-", "F", "L"]),
        new Set(["-", "7", "J"]),
      ];
  }

  if (y > 0) {
    let above = grid[y - 1][x];
    if (typeof above != "string") {
      above = above.difference(top);
      if (above.size == 1) {
        grid[y - 1][x] = above.values().next().value;
        propagate(x, y - 1, grid);
      }
    }
  }
  if (y < grid.length - 1) {
    let below = grid[y + 1][x];
    if (typeof below != "string") {
      below = below.difference(bottom);
      if (below.size == 1) {
        grid[y + 1][x] = below.values().next().value;
        propagate(x, y + 1, grid);
      }
    }
  }
  if (x > 0) {
    let toLeft = grid[y][x - 1];
    if (typeof toLeft != "string") {
      toLeft = toLeft.difference(left);
      if (toLeft.size == 1) {
        grid[y][x - 1] = toLeft.values().next().value;
        propagate(x - 1, y, grid);
      }
    }
  }
  if (x < grid.length - 1) {
    let toRight = grid[y][x + 1];
    if (typeof toRight != "string") {
      toRight = toRight.difference(right);
      if (toRight.size == 1) {
        grid[y][x + 1] = toRight.values().next().value;
        propagate(x + 1, y, grid);
      }
    }
  }
}