// Original broken code:
// const city = "ქუთაისი";
// city = "ზუგდიდი";
// let 2ndCity = "ფოთი";
// console.log(`ქალაქები: ${city}, ${secondcity}`);

// Changed const to let so city can be reassigned later.
let city = "ქუთაისი";

// 2. TypeError: Assignment to constant variable. Reassigning a constant binding when city was declared with const.
city = "ზუგდიდი";

// 1. SyntaxError: Invalid or unexpected token. Variable identifiers cannot start with a digit.
let secondCity = "ფოთი";

// 3. ReferenceError: secondcity is not defined. Secondcity is not defined due to case mismatch with secondCity.
console.log(`ქალაქები: ${city}, ${secondCity}`);