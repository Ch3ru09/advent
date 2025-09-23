const fs = require("fs/promises");

let path = "./data.txt";
// let path = "./test.txt";

fs.readFile(path, { encoding: "utf8" })
  .then((data) => {
    const left = [];
    const right = [];

    data = data.matchAll(/[0-9]+/g);
    let i = 0;
    for (let x of data) {
      if (i % 2 == 0) {
        left.push(x[0]);
      } else {
        right.push(x[0]);
      }
      i++;
    }
    left.sort();
    right.sort();
    return [left, right];
  })
  .then(([left, right]) => {
    let total = 0;
    for (let i = 0; i < left.length; i++) {
      total += Math.abs(left[i] - right[i]);
    }
    console.log(total);
  });

