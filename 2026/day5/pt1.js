import fs from "fs";

import { modifyNumber } from "./numberManipulation";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  const buttons = data.slice(1, data.length - 1).split("] [");
  const numbers = new Set();

  buttons.forEach((button) => {
    for (let i = 0; i < buttons.length; i++) {
      for (let j = 0; j < buttons.length; j++) {
        const newNumber = getNewNumber(button, buttons[i], buttons[j]);

        numbers.add(newNumber);
      }
    }
  });

  console.log([...numbers].reduce((acc, num) => acc + num, 0));
});

function getNewNumber(button1, button2, button3) {
  let number = 0;

  for (let button of [button1, button2, button3]) {
    number = modifyNumber(number, button);
  }

  return number;
}

// * 20946

