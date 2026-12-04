import fs from "fs"


// fs.readFile("./test-data.txt", "utf8", (_, data) => {
fs.readFile("./data.txt", "utf8", (_, data) => {
    
    let totalSquares = 0;
    
    data = data.split("\r\n")
    const width = data.length;

    data.forEach((line, y) => {
        for (let x = 0; x < width; x++) {
            const currentChar = line.charAt(x);
            if (currentChar == ".") continue;

            // for (let k = Math.min(width-y-1, width-x-1); k > 0; k--) {
            //     if (data[y+k].charAt(x+k) == ".") continue;
            //     if (data[y].charAt(x+k) == ".") continue;
            //     if (data[y+k].charAt(x) == ".") continue;

            //     totalSquares++;
            // }

            for (let dy = 1; y+dy < width && x-dy >= 0; dy++) {
                for (let dx = 0; y+dx < width && x+dx < width; dx++) {
                    if (data[y+dy].charAt(x+dx) == ".") continue;
                    
                    // if (x-dy < 0 || y+dx >= width) continue;
                    if (data[y+dx].charAt(x-dy) == ".") continue;
                    
                    // if (y+dx+dy >= width || x+dx-dy < 0) continue;
                    if (y+dx+dy >= width || x+dx-dy < 0) continue;
                    if (data[y+dx+dy].charAt(x+dx-dy) == ".") continue;
                    
                    totalSquares++;
                }
            }
        }
    })
    
    console.log(totalSquares);
})

// * 2072
