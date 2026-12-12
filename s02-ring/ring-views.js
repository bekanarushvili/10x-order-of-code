// IMPORTANT NOTE: This single ring-views.js file covers both the Hard practice ("Three Views of the Ring") and the Team Challenge (+30 XP)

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

// Single new variable for the mentor's one-sentence assessment
const mentorNote = "კარგი დასაწყისია, მთავარია სტაბილურობა შეინარჩუნო.";

// 1. Full format with separator
console.log("==========");
console.log(`სახელი: ${apprenticeName}
დაბადების წელი: ${birthYear}
ასაკი: ${age}
აქტიური სტატუსი: ${isActive}
რანგი: ${rank}
დასრულებული ქვესტები: ${completedQuests}
შეფასება: ${mentorNote}`);

// 2. Short format with separator (strictly 3 lines)
console.log("==========");
console.log(`${apprenticeName}
რანგი: ${rank}
ქვესტები: ${completedQuests}`);

// 3. Single-line chat format with separator and three "·" delimiters
console.log("==========");
console.log(`${apprenticeName} · ${rank} · ${completedQuests} ქვესტი · აქტიური: ${isActive}`);