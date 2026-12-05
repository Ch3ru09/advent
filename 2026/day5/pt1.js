import fs from "fs";

const functions = [];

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

function modifyNumber(input, button) {
  if (button == "bksp") {
    return backspace(input);
  }
  if (button == "oct") {
    return oct(input);
  }
  if (button.charAt(1) == "-") {
    return replace(input, button.charAt(0), button.charAt(button.length - 1));
  }
  switch (button.charAt(0)) {
    case "*":
      return multiply(input, button.charAt(1));
    case "/":
      return divide(input, button.charAt(1));
    default:
      return concat(input, button.charAt(0));
  }
}

function concat(input, newValue) {
  return input * 10 + Number(newValue);
}

function multiply(input, multiplier) {
  return input * Number(multiplier);
}

function divide(input, divisor) {
  return Math.floor(input / Number(divisor));
}

function replace(input, selection, replacement) {
  return Number(input.toString().replaceAll(selection, replacement));
}

function oct(input) {
  return Number(input.toString(8));
}

function backspace(input) {
  return Math.floor(input / 10);
}

// * 20946
