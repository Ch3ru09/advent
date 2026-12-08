import fs from "fs";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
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


    // const coord1 = [11, 20];
    // const coord2 = [10, 22];
    // const coord3 = [12, 20];
    // const point = 7;

    // const coord1 = [47, 30];
    // const coord2 = [29, 59];
    // const coord3 = [56, 35];
    const point = 2026;

    const locations = [-1, -1, -1, -1];

    const firstLine = [];
    const secondLine = [];

    getFirstLine(origin, origin, 0, 0, point, locations, grid, secondLine, firstLine);
    console.log(firstLine, secondLine);
    getLines(secondLine, firstLine, 1, point, locations, grid);

});

function getFirstLine(currentNode, lastNode, x, y, point, locations, grid, secondLine, firstLine) {
    const newNodes = [...grid.get(currentNode)];
    firstLine.push(currentNode);

    if (newNodes.length == 2 && secondLine.length == 0) {
        if (currentNode < 4) {
            locations[currentNode] = [x, y];
        }
        if (currentNode == point) {
            locations[3] = [x, y];
        }
        secondLine.push(newNodes[0]);

        return getFirstLine(newNodes[1], currentNode, x + 1, y, point, locations, grid, secondLine, firstLine);
    }

    let nextNode;
    for (let i = 0; i < newNodes.length; i++) {
        const newNode = newNodes[i];
        if (newNode == lastNode) continue;

        const edges = [...grid.get(newNode)];

        if (edges.length > 3) {
            secondLine.push(newNode);
            continue;
        };

        if (newNode < 4) {
            locations[newNode - 1] = [x + 1, y];
        }
        if (newNode == point) {
            locations[4] = [x + 1, y];
        }

        if (edges.length == 2) {
            firstLine.push(newNode);
            if (edges[0] == currentNode) {
                secondLine.push(edges[1]);
                return secondLine;
            }
            secondLine.push[edges[0]];
            return secondLine;
        }

        nextNode = newNode;
    }

    if (locations.length >= 4) return;

    return getFirstLine(nextNode, currentNode, x + 1, y, point, locations, grid, secondLine, firstLine);
}

function getLines(currentLine, lastLine, y, point, locations, grid) {
    const nextline = [];
    for (let x = 0; x < currentLine.length; x++) {
        const node = currentLine[x];

        if (y < currentLine.length - 1) {
            grid.get(node).forEach(edge => {

                // console.log(x, edge, currentLine[x - 1], currentLine[x + 1], lastLine[x]);
                if (edge == lastLine[x]) return;
                if (currentLine[x + 1] && edge == currentLine[x + 1]) return;
                if (currentLine[x - 1] && edge == currentLine[x - 1]) return;

                nextline.push(edge);
            });
        }

        if (node < 4) {
            locations[node - 1] = [x, y];
        }
        if (node == point) {
            locations[3] = [x, y];
        }
        if (!locations.includes(-1)) return;
    }
    // getLines(nextline, currentLine, y + 1, point, locations, grid);
};