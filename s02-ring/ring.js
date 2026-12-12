// Apprentice data: fixed values with const, mutable progress with let
const apprenticeName = "ბექა";
const birthYear = 2000;
const isActive = true;
let rank = "შეგირდი";
let completedQuests = 1;

// Calculate apprentice age from current year and birth year
const currentYear = 2026;
const age = currentYear - birthYear;

// Print the full ring summary in a single template literal block
console.log(`შეგირდის ბეჭედი:
სახელი: ${apprenticeName}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური სტატუსი: ${isActive}
რანგი: ${rank}
დასრულებული ქვესტები: ${completedQuests}`);

// Check the runtime type of each initial variable
console.log(typeof apprenticeName);
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rank);
console.log(typeof completedQuests);

// Update rank and quest count, then print the updated ring
rank = "აქტიური შეგირდი";
completedQuests += 1;

console.log(`განახლებული ბეჭედი:
სახელი: ${apprenticeName}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური სტატუსი: ${isActive}
რანგი: ${rank}
დასრულებული ქვესტები: ${completedQuests}`);