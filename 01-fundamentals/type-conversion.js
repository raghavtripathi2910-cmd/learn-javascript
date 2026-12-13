// Values from prompt() are strings.
// Convert them before doing calculations.

let firstNumber = "20";
let secondNumber = "5";

console.log("Before conversion:", firstNumber + secondNumber);

firstNumber = Number(firstNumber);
secondNumber = Number(secondNumber);

console.log("After conversion:", firstNumber + secondNumber);

// Other common conversions
console.log(String(100));
console.log(Number("45"));
console.log(Boolean(1));
