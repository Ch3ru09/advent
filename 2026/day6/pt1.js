import fs from "fs"

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
    const grid = new Map()

    data.split(/\r?\n/).forEach((line) => {
        const nodes = line.split("-")
        const baseNode = nodes[0];
        for (let otherNode of nodes[1].split(",")) {
            if (!grid.has(baseNode)) {
                grid.set(baseNode, new Set([otherNode]))
            }
            if (!grid.has(otherNode)) {
                grid.set(otherNode, new Set([baseNode]))
            }

            grid.get(baseNode).add(otherNode)
            grid.get(otherNode).add(baseNode)
        }
    })


    let corners = []
    const prevNodes = new Set()

    for (let node of grid.entries()) {
        if (node[1].size > 2) continue;
        corners.push(node)

        if (corners.length == 2) break;
    }

    bigLoop: while (corners[0][0] !== corners[1][0]) {
        const pendingAdd = []
        const pendingDelete = []
        for (let i = 0; i < corners.length; i++) {
            let corner = corners[i];
            const newNodes = [];

            for (let edge of corner[1].values()) {
                if (prevNodes.has(edge)) {
                    pendingDelete.push(edge);
                    continue;
                };
                pendingAdd.push(edge)
                newNodes.push(grid.get(edge))
            }
            if (corners[0][0] == corners[1][0]) {
                break bigLoop;
            }

            for (let trialNode of newNodes[0].values()) {
                if (trialNode == corners[i][0]) continue;

                if (!newNodes[1].has(trialNode)) continue;
                corners[i] = [trialNode, grid.get(trialNode)]
                break
            }
        }
        for (let x of pendingDelete) {
            prevNodes.delete(x)
        }
        for (let x of pendingAdd) {
            prevNodes.add(x)
        }
    }

    console.log(corners);
})

// * 600