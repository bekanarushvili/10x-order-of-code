# S3: The Gate Toll (`s03-gate`)

![Node.js](https://img.shields.io/badge/Node.js-v26.14.0-339933?style=flat&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Program](https://img.shields.io/badge/10x-Front--End_Development-0A66C2?style=flat&labelColor=ff2257)
![Order of Code](https://img.shields.io/badge/-Order_of_Code-000000?style=flat&labelColor=ff2257)

Operators, expressions, precedence, and explicit type coercion quest (**S3: The Gate Toll**) completed within the **10x Front-End Development Program** (**The Order of Code** track). Located inside `s03-gate` to maintain clean session-by-session repository organization.

## Apprentice
- **Name:** Beka Narushvili
- **Track & Session:** Chapter A - The First Spark - Session 3 (Dec 15, 2026)

## Main Quest
- `gate.js` - Core quest file calculating the gate toll from `age`, `isMember`, `itemCount`, `baseFee`, `entryFee`, `bundleSize`, and `coinsText` using operators only (no `if`), strict `===` comparisons, modulo (`%`) and parentheses grouping, explicit type conversions (`Number()`, `String()`, `parseInt()`), pre-run predictions, and post-run verification notes.

## How to Run
```bash
node ring.js
```

## Key Concepts Practiced
- Arithmetic, comparison (`===`), modulo (`%`), and logical (`&&`, `||`, `!`) operators without conditional branching (`if`)
- Operator precedence and explicit parenthesization (`fullBundles` computed via `leftover`, grouped `totalFee`)
- Compound assignment operators (`+=`, `-=`, `*=`, `++`) without repeating `coins = coins ...`
- Explicit vs. implicit type coercion (`coinsText + 5` vs. `Number(coinsText) + 5`, `String(itemCount)`, and `parseInt("12.9")`)
- Writing pre-execution predictions (`// ვარაუდი:`) and comparing them against actual Node.js console output and review notes

## Optional Practice Exercises
Completed alongside the main quest for hands-on reinforcement:
- `coins.js` - Tracks `coins` (`10`) across sequential `+=`, `-=`, `*=`, and `++` updates without `coins = coins` reassignment (`15`, `12`, `24`, `25`).
- `parity.js` - Prints even/odd checks for `14`, `7`, and `0` using template literals and `% 2 === 0` without `if` (verified with `a = 9`).
- `guard.js` - Evaluates `canOpen`, `nightPass`, `canEnter`, and `mustWait` using `&&`, `||`, and `!` without `if` (verified with `hasKey = false`).
- `convert.js` - Compares `a + b`, `a - b`, `Number(a) + b`, `String(b) + a`, and `parseInt("3.99")` with `// ვარაუდი:` comments and end-of-file review notes.
- `camp.js` - Distributes `students` (`23`) into rooms (`roomSize = 4`) and weeks (`totalDays = 45`) using `%`, `-`, `/`, and `===` without `if` or `Math` (verified with `students = 24, totalDays = 14` and `students = 3`).
- `scales.js` - Fixes operator precedence, string coercion, and strict equality (`===`) in four lines with inline error explanations (verified with `count = 4`).
- `receipt.js` - Formats an 8-line gate receipt in a single `console.log` and template literal using `Number(coinsText)` and `>=` (verified with `coinsText = "40"` and `itemCount = 5`).
- `group.js` - Computes group discount (`10%` for `groupSize > 5`, `0%` for `groupSize = 5`), pre-discount toll, and post-discount toll via `Number(true) === 1` without `if`, with a comment explaining why boolean-to-number coercion turns `true` into `1` and `false` into `0`; covers both the advanced exercise and the Team Challenge (`+40 XP`).

## File Naming Note
Because `gate.js` is the required submission file for the session and `group.js` covers both the advanced exercise and the Team Challenge (`+40 XP`), all supplemental scripts are kept in separate files inside `s03-gate` so the main quest file remains clean and untouched.