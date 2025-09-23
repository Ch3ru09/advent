const fs = require("fs/promises");

let path = "./data.txt";
// let path = "./test.txt"
// 48381165

let dirs = [];

fs.readFile(path, { encoding: "utf8" }).then((data) => {
  data = data.split("\n");
  data = arrangeData(data);
  // console.log(getDir("/", data))
});

function arrangeData(data) {
  let currentDir = null;
  let content = {};
  let temp = [];
  data.forEach((line) => {
    if (line.includes("cd ")) {
      if (temp.length > 0) {
        content[currentDir] = temp;
        temp = [];
      }
      currentDir = line.split(" ").at(-1);
      if (currentDir != "..") return;
      currentDir = null;
      return;
    }

    if (line.includes("$")) return;
    temp.push(line);
  });
  if (temp.length > 0) {
    content[currentDir] = temp;
  }
  return content;
}

function getDir(dir, data) {
  // if (dirs.includes(dir)) return 0

  let total = 0;
  data[dir].forEach((line) => {
    if (line.includes("dir")) {
      let res = getDir(line.split(" ").at(-1), data);
      res.return;
    }
    total += Number(line.split(" ")[0]);
  });
  dirs.push(dir);
  return total;
}

// ! 18143709 >
// ! 14187980 >
// ! 575435   <

