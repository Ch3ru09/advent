import fs from "fs";

// fs.readFile("./test-data.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
  let [seed, start, length] = data.split("\r\n").map(line => {
    return line.split(": ")[1];
  });

  const seedLength = seed.length;
  start = Number(start) - 1 + 100000000000000;
  length = Number(length);

  let password = "";
  for (let i = start; i < start + length; i++) {
    password += seed.charAt(findPosition(i, seedLength));
  }
  console.log(password);

});

function quadratic(index) {
  const a = 1;
  const b = 1;
  const c = index * -2;

  const discriminant = b ** 2 - 4 * a * c;
  if (discriminant < 0) throw new Error("Negative number in square root");
  const imPart = Math.sqrt(discriminant);
  const positive = (-b + imPart) / (2 * a);
  return Math.max(positive);
}

function triangle(n) {
  return (n * (n + 1)) / 2;
}

/**
 * 
 * @param {number} i 
 * @param {number} seedLength 
 * @returns {number} 0-th index of the character in the seed
 */
function findPosition(i, seedLength) {
  const offset = i - seedLength;
  if (offset < 0) return i;

  const leftSide = Math.floor(quadratic(offset));
  const offsetTriangle = triangle(leftSide);

  const displacement = offset - offsetTriangle;
  const newIndex = leftSide - displacement + leftSide;


  return findPosition(newIndex, seedLength);
}

// * pjndgvtsppvntspj