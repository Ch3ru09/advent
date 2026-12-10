const allTraces = new Set(["|", "-", "F", "7", "L", "J"]);

export function generateGrid(row, y, checked) {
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
                let create = new Set(allTraces);
                if (y == 0) {
                    create = create.difference(new Set(["|", "L", "J"]));
                }
                if (x == 0) {
                    create = create.difference(new Set(["-", "7", "J"]));
                }
                if (y == row.length - 1) {
                    create = create.difference(new Set(["|", "7", "F"]));
                }
                if (x == row.length - 1) {
                    create = create.difference(new Set(["-", "L", "F"]));
                }
                if (create.size == 1) {
                    create = create.values().next().value;
                    checked.push([x, y]);
                }
                return create;
            default:
                checked.push([x, y]);
                return item;
        }
    });
}

export function propagate(x, y, grid) {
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
            grid[y - 1][x] = above.difference(top);
            if (grid[y - 1][x].size == 1) {
                grid[y - 1][x] = grid[y - 1][x].values().next().value;
                propagate(x, y - 1, grid);
            }
        }
    }
    if (y < grid.length - 1) {
        let below = grid[y + 1][x];
        if (typeof below != "string") {
            grid[y + 1][x] = below.difference(bottom);
            if (grid[y + 1][x].size == 1) {
                grid[y + 1][x] = grid[y + 1][x].values().next().value;
                propagate(x, y + 1, grid);
            }
        }
    }
    if (x > 0) {
        let toLeft = grid[y][x - 1];
        if (typeof toLeft != "string") {
            grid[y][x - 1] = toLeft.difference(left);
            if (grid[y][x - 1].size == 1) {
                grid[y][x - 1] = grid[y][x - 1].values().next().value;
                propagate(x - 1, y, grid);
            }
        }
    }
    if (x < grid.length - 1) {
        let toRight = grid[y][x + 1];
        if (typeof toRight != "string") {
            grid[y][x + 1] = toRight.difference(right);
            if (grid[y][x + 1].size == 1) {
                grid[y][x + 1] = grid[y][x + 1].values().next().value;
                propagate(x + 1, y, grid);
            }
        }
    }
}