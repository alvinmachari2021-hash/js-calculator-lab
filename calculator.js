// History array to store calculations
let history = [];

// Arithmetic functions
function add(a, b) {
  let result = a + b;
  saveCalculation(a, b, '+', result);
  return result;
}

function subtract(a, b) {
  let result = a - b;
  saveCalculation(a, b, '-', result);
  return result;
}

function multiply(a, b) {
  let result = a * b;
  saveCalculation(a, b, '*', result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.log("Error: Division by zero");
    return null;
  }
  let result = a / b;
  saveCalculation(a, b, '/', result);
  return result;
}

// Save calculation details
function saveCalculation(a, b, operator, result) {
  history.push(`${a} ${operator} ${b} = ${result}`);
}

// Display history
function showHistory() {
  console.log("Calculation History:");
  history.forEach((calc, index) => {
    console.log(`${index + 1}: ${calc}`);
  });
}

// Example usage
console.log(add(5, 3));       // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(7, 2));  // 14
console.log(divide(20, 5));   // 4

showHistory();