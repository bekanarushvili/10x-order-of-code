const a = "8";
const b = 2;

// Prediction: "82" because + with a string concatenates
console.log(a + b);

// Prediction: 6 because - coerces operands to numbers
console.log(a - b);

// Prediction: 10 because Number(a) converts "8" to 8
console.log(Number(a) + b);

// Prediction: "28" because String(b) converts 2 to "2" and + concatenates
console.log(String(b) + a);

// Prediction: 3 because parseInt() reads only the leading integer part
console.log(parseInt("3.99"));

// Summary: all predictions were correct.