// index.js
// Simple Math Calculator using Math module

// Absolute Value
function absoluteValue(n) {
  return Math.abs(n);
}

// Power
function power(base, exp) {
  return Math.pow(base, exp);
}

// Square Root
function squareRoot(n) {
  return Math.sqrt(n);
}

// Maximum and Minimum
function maxMin(arr) {
  return {
    max: Math.max(...arr),
    min: Math.min(...arr)
  };
}

// Random Integer
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Custom Rounding
function roundTo(n, decimals) {
  return Number(n.toFixed(decimals));
}

// ---------- Test cases ----------
console.log("Absolute value of -45.67:", absoluteValue(-45.67));
console.log("5 to the power of 3:", power(5, 3));
console.log("Square root of 144:", squareRoot(144));

const numbers = [3, 78, -12, 0.5, 27];
const mm = maxMin(numbers);
console.log("Max:", mm.max, "| Min:", mm.min);

console.log("Random number between 1 and 50:", randomInt(1, 50));
console.log("23.67891 rounded to 2 decimals:", roundTo(23.67891, 2));

