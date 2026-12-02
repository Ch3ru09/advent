import fs from "fs"

import colorToNumber from "./colorToNumber.js";

const test = "vvvvvv"

fs.readFile("./data.txt", "utf8", (_, data) => {
    let totalSteps = 0;

    let previousColor = 0;
    const numbers = 6;

    // test.split("").forEach(instruction => {
    data.split("").forEach(instruction => {
        const currentColor = colorToNumber(instruction);
        const distance = (currentColor - previousColor + numbers) % numbers
        totalSteps += currentColor == previousColor ? numbers : distance;
        previousColor = currentColor;
    })

    console.log(totalSteps);
})