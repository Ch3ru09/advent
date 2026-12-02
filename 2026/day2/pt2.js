import fs from "fs"

import colorToNumber from "./colorToNumber.js";

const test = "roygbvroygbvroygbv"

fs.readFile("./data.txt", "utf8", (_, data) => {
    let counts = [0, 0, 0, 0, 0, 0];
    const numbers = 6;

    // test.split("").forEach(instruction => {
    data.split("").forEach(instruction => {
        const currentColor = colorToNumber(instruction);
        counts[currentColor] += 1;
    })
    
    let totalSteps = counts[0] * 6;
    let previousColor = 0;
    for (let j = numbers - 1; j > 0; j--) {
        let current = (j + numbers) % numbers;
        if (counts[current] < 1) continue;
        totalSteps += (current-previousColor + numbers) % numbers;
        totalSteps += (counts[current]-1) * 6;
        previousColor = current;
    }

    console.log(totalSteps, counts);
})