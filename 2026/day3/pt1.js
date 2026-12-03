import fs from "fs"


// fs.readFile("./test-data.txt", "utf8", (_, data) => {
fs.readFile("./data.txt", "utf8", (_, data) => {
    
    let totalSquares = 0;
    
    data = data.split("\r\n")
    const width = data.length;

    data.forEach((line, i) => {
        for (let j = 0; j < width; j++) {
            const currentChar = line.charAt(j);
            if (currentChar == ".") continue;

            for (let k = Math.min(width-i-1, width-j-1); k > 0; k--) {
                if (data[i+k].charAt(j+k) == ".") continue;
                if (data[i].charAt(j+k) == ".") continue;
                if (data[i+k].charAt(j) == ".") continue;

                totalSquares++;
            }
        }
    })

    console.log(totalSquares);
    
})

// * 368