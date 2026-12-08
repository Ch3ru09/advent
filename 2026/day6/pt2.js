import fs from "fs";

fs.readFile("./test-data.txt", "utf8", (_err, data) => {
    // fs.readFile("./data.txt", "utf8", (_err, data) => {
    const grid = new Map();

    data.split(/\r?\n/).forEach((line) => {
        const nodes = line.split("-");
        const baseNode = Number(nodes[0]);
        for (let otherNode of nodes[1].split(",")) {
            otherNode = Number(otherNode);
            if (!grid.has(baseNode)) {
                grid.set(baseNode, new Set([otherNode]));
            }
            if (!grid.has(otherNode)) {
                grid.set(otherNode, new Set([baseNode]));
            }

            grid.get(baseNode).add(otherNode);
            grid.get(otherNode).add(baseNode);
        }
    });

    let origin;
    for (let [node, edge] of grid.entries()) {
        if (edge.size > 2) continue;
        origin = node;
        break;
    }


    const coord1 = [11, 20];
    const coord2 = [10, 22];
    const coord3 = [12, 20];
    const point = 7;

    // const coord1 = [47, 30];
    // const coord2 = [29, 59];
    // const coord3 = [56, 35];
    // const point = 2026;

    const locations = [];

    const secondLine = [];
    getLine(origin, origin, 0, 0, point, locations, grid, secondLine);
    let x = 0;
    let y = 1;

    const nextLine = [];
    while (y < secondLine.length && )
});

function getLine(currentNode, lastNode, x, y, point, locations, grid, secondLine) {
    const newNodes = [...grid.get(currentNode)];

    if (newNodes.length == 2 && secondLine.length == 0) {
        if (currentNode < 4) {
            locations[currentNode] = [x, y];
        }
        if (currentNode == point) {
            locations[4] = [x, y];
        }
        secondLine.push(newNodes[0]);
        return getLine(newNodes[1], currentNode, x + 1, y, point, locations, grid, secondLine);
    }

    for (let i = 0; i < newNodes.length; i++) {
        const newNode = newNodes[i];
        if (newNode == lastNode) continue;

        const edges = [...grid.get(newNode)];
        if (edges.length > 3) {
            secondLine.push(newNode);
            continue;
        };

        if (newNode < 4) {
            locations[newNode] = [x + 1, y];
        }
        if (newNode == point) {
            locations[4] = [x + 1, y];
        }


        if (edges.length == 2) {
            if (edges[0] == currentNode) {
                secondLine.push(edges[1]);
                return secondLine;
            }
            secondLine.push[edges[0]];
            return secondLine;
        }
    }

    if (locations.length >= 4) return;

    return secondLine;
}