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

    const coord1 = [11, 20];
    const coord2 = [10, 22];
    const coord3 = [12, 20];
    const destination = 7;

    // const coord1 = [47, 30];
    // const coord2 = [29, 59];
    // const coord3 = [56, 35];
    // const destination = 2026;


    const seen = [new Set(), new Set(), new Set()];

    const dist1 = breathFirstSearch(1, 1, destination, 0, seen[0], grid);
    const dist2 = breathFirstSearch(2, 2, destination, 0, seen[1], grid);
    const dist3 = breathFirstSearch(3, 3, destination, 0, seen[2], grid);

    console.log(dist1, dist2, dist3);
});


function breathFirstSearch(origin, currentNode, destination, distance, seen, grid) {
    for (let newNode of grid.get(currentNode).values()) {
        if (seen.has(newNode)) continue;

        if (newNode == destination) {
            return distance + 1;
        }

        seen.add(newNode);

        return breathFirstSearch(origin, newNode, destination, distance + 1, seen, grid);
    }

    return distance;
}