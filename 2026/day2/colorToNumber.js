export default function colorToNumber(color) {
    switch (color) {
        case "r":
            return 0
        case "o":
            return 1
        case "y":
            return 2
        case "g":
            return 3
        case "b":
            return 4
        case "v":
            return 5
        default:
            return 0
    }
}