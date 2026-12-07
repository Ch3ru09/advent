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
	const origin = 7;

	// const coord1 = [47, 30];
	// const coord2 = [29, 59];
	// const coord3 = [56, 35];
	// const origin = 2026;


	const seen = new Set();

	const dist = breathFirstSearchEdge(new Set([origin]), 0, [], seen, grid, new Set());
	const dist1 = breathFirstSearchEdge(new Set([1]), 0, [], seen, grid, new Set());
	const dist2 = breathFirstSearchEdge(new Set([2]), 0, [], seen, grid, new Set());
	const dist3 = breathFirstSearchEdge(new Set([3]), 0, [], seen, grid, new Set());

	console.log(dist, dist1, dist2, dist3);
});

/**
 * 
 * @param {Set<number>} currentNodes
 * @param {number} currentDistance
 * @param {number[]} distances 
 * @param {Set<number>} seen 
 * @param {Map<number, Set<number>>} grid 
 * @returns {number[]}
 */
function breathFirstSearchEdge(currentNodes, currentDistance, distances, seen, grid, edge) {
	const newNodes = new Set();

	for (let node of currentNodes) {
		if (currentDistance == 0 && grid.get(node).size == 2) {
			distances.push(0);
			edge.add(node);
		}
		grid.get(node).values().forEach(nearest => {
			if (seen.has(nearest)) return;
			if (edge.has(nearest)) return;
			if (grid.get(nearest).size < 3) {
				edge.add(nearest);
			}
			if (grid.get(nearest).size == 2) {
				distances.push(currentDistance + 1);
				return;
			}

			newNodes.add(nearest);
		});
	}

	if (distances.length >= 4) {
		return distances;
	}

	return breathFirstSearchEdge(newNodes, currentDistance + 1, distances, currentNodes, grid, edge);
}