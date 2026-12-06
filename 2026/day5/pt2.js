import fs from "fs";

import { modifyNumber } from "./numberManipulation";


fs.readFile("./test-data.txt", "utf8", (_err, data) => {
  const buttons = data.slice(1, data.length - 1).split("] [");
  const numbers = new Set();


});


function getNumbers(numbers, buttons, currentNumber = 0) {

}