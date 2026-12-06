import fs from "fs";

fs.readFile("./test-data.txt", "utf8", (_err, data) => {
  const buttons = data.slice(1, data.length - 1).split("] [");
  const numbers = new Map();
});

