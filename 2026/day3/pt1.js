import fs from "fs"

const test = "roygbvroygbvroygbv"

fs.readFile("./data.txt", "utf8", (_, data) => {
    data.split("").forEach(instruction => {})

})