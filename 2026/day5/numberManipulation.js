export function modifyNumber(input, button) {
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

