# S2: The Apprentice's Ring (`s02-ring`)

![Node.js](https://img.shields.io/badge/Node.js-v26.14.0-339933?style=flat&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Program](https://img.shields.io/badge/10x-Front--End_Development-0A66C2?style=flat&labelColor=ff2257)
![Order of Code](https://img.shields.io/badge/-Order_of_Code-000000?style=flat&labelColor=ff2257)

Variables, primitive data types, and template literals quest (**S2: The Apprentice's Ring**) completed within the **10x Front-End Development Program** (**The Order of Code** track). Located inside `s02-ring` to maintain clean session-by-session repository organization.

## Apprentice
- **Name:** Beka Narushvili
- **Track & Session:** Chapter A - The First Spark - Session 2 (Dec 10, 2026)

## Main Quest
- `ring.js` - Core quest file declaring five apprentice variables (`const` for fixed values, `let` for mutable progress), computing age from `birthYear`, inspecting types with `typeof`, and printing both the initial and updated ring blocks using template literals.

## How to Run
```bash
node ring.js
```

## Key Concepts Practiced
- Intentional variable declaration with `const` (immutable bindings) and `let` (mutable bindings)
- Working with primitive data types (`string`, `number`, `boolean`) and runtime `typeof` inspection
- Building multi-line formatted output with template literals (`${}`) vs. string concatenation (`+`)
- Identifying and resolving `SyntaxError`, `TypeError`, and `ReferenceError` issues step by step

## Optional Practice Exercises
Completed alongside the main quest for hands-on reinforcement:
- `boxes.js` - Practices variable declaration, reassignment, and `typeof` inspection.
- `types.js` - Compares primitive types vs. quoted values (`"42"`, `"true"`, `""`) with type predictions and `typeof` logs.
- `greet.js` - Produces identical console output using both string concatenation (`+`) and template literals.
- `fix.js` - Diagnoses and resolves sequential `SyntaxError`, `TypeError`, and `ReferenceError` bugs with inline comments.
- Medium practice scripts - Explores variable updates, type behavior, and formatted console output in Node.js.
- `predict.js`, `prediction.txt`, and `result.txt` - Documents execution flow prediction before running the script, captures the actual `TypeError` at line 10 with an explanation, and resolves the constant reassignment issue.
- `ring-views.js` - Extends the apprentice ring with `mentorNote` and prints three formatted views (full, 3-line short, and single-line chat) separated by dividers; covers both the Hard practice exercise and the Team Challenge (`+30 XP`).

## File Naming Note
Because both the Hard practice exercise and the Team Challenge (`+30 XP`) built upon `ring.js`, a separate file (`ring-views.js`) was created inside `s02-ring` so the main quest file `ring.js` remained untouched and clean for submission.