import fs from "fs";

const functions = [];

console.log(oct(120));

fs.readFile("./data.txt", "utf-8", (_, data) => {});

function backspace(input) {
  return Math.floor(input / 10);
}

function concat(input, newValue) {
  return input * 10 + newValue;
}

function multiply(input, multiplier) {
  return input * multiplier;
}

function divide(input, divisor) {
  return Math.floor(input / divisor);
}

function replace(input, selection, replacement) {}

function oct(input) {
  return Number(input.toString(8));
}

