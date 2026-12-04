import fs from "fs"

// fs.readFile("./test-data2.txt", "utf8", (_err, data) => {
fs.readFile("./data.txt", "utf8", (_err, data) => {
    const line = data.replaceAll("\r\n", "");

    inst: for (let instructionLength = 1; instructionLength <= line.length; instructionLength++) {
        const missing = line.length % instructionLength
        let modLine = line;
        if (missing > 0) {
            modLine += line.slice(missing, instructionLength)
        }
        

        for (let i = 0; i < instructionLength; i++) {
            let ref = modLine.charAt(i)

            for (let j = i + instructionLength; j < modLine.length; j += instructionLength) {
                const comparedChar = modLine.charAt(j);
                if (comparedChar == "?") continue;
                if (ref == "?") {
                    ref = comparedChar;
                    continue;
                }
                if (comparedChar != ref) {
                    continue inst;
                }
            }
        }
        console.log(instructionLength);
        break;
    }

    
})

// * 1837