import fs from "fs";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  const instructions = {};

  data.split("\r\n").forEach(line => {
    if (line.includes("is at")) {
      const split = line.split(" is at ");
      const [x, y] = split[1].split(",");
      instructions[split[0]] = ["coord", Number(x), Number(y)];
      return;
    }
    if (line.includes("from")) {
      const splitFrom = line.split(" from ");
      const origin = splitFrom[1];
      const splitIs = splitFrom[0].split(" is ");
      const deltas = splitIs[1].split(",");
      instructions[splitIs[0]] = ["translate", origin, Number(deltas[0]), Number(deltas[1])];
      instructions[origin] = ["translate-reverse", splitIs[0], -Number(deltas[0]), -Number(deltas[1])];
      return;

    }
    if (line.includes("is between")) {
      const splitBetween = line.split(" is between ");
      const origins = splitBetween[1].split(" and ");
      instructions[splitBetween[0]] = ["between", ...origins];


      return;
    }
  });

  console.log(getCoordinate("X", instructions));
});

function getCoordinate(key, instructions) {
  const value = instructions[key];

  if (value[0] == "coord") {
    return [value[1], value[2]];
  }
  if (value[0] == "translate") {
    const [x, y] = getCoordinate(value[1], instructions);
    return [value[2] + x, value[3] + y];
  }
  if (value[0] == "between") {
    const [x1, y1] = getCoordinate(value[1], instructions);
    const [x2, y2] = getCoordinate(value[2], instructions);
    return [(x1 + x2) / 2, (y1 + y2) / 2];
  }

  console.log("how did you get here");
  return;
}
