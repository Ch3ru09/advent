import fs from "fs";

import { modifyNumber } from "./numberManipulation.js";


// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  const buttons = data.slice(1, data.length - 1).split("] [");
  const numbers = new Set();

  getNumbers(numbers, buttons)

  console.log([...numbers].reduce((a, b) => a + b, 0));
});

/**
 * 
 * @param {Set<number>} numbers 
 * @param {string[]} buttons 
 * @param {number} currentNumber 
 */
function getNumbers(numbers, buttons, currentNumber = 0) {
  for (let button of buttons) {
    const newNumber = modifyNumber(currentNumber, button);
    if (newNumber > 9999) continue;
    if (numbers.has(newNumber)) continue;
    numbers.add(newNumber);
    getNumbers(numbers, buttons, newNumber)
  }
}

// * 38466243