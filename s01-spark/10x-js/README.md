# S1: The Dark Crystal (`10x-js`)

![Node.js](https://img.shields.io/badge/Node.js-v26.14.0-339933?style=flat&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-Browser_Console-E34F26?style=flat&logo=html5&logoColor=white)
![Program](https://img.shields.io/badge/10x-Front--End_Development-0A66C2?style=flat&labelColor=ff2257)
![Order of Code](https://img.shields.io/badge/-Order_of_Code-000000?style=flat&labelColor=ff2257)

Introductory JavaScript and Node.js quest (**S1: The Dark Crystal**) completed within the **10x Front-End Development Program** (**The Order of Code** track). Located inside `s01-spark/10x-js` to preserve the quest's required directory name while maintaining session-by-session repository organization.

## Apprentice
- **Name:** Beka Narushvili
- **Track & Session:** Chapter A - The First Spark - Session 1 (Dec 8, 2026)

## Main Quest
- `spark.js` - Core quest file that prints the apprentice card in the console with separate `console.log` calls, divider lines, and explanatory comments.

## How to Run
```bash
node spark.js
```

## Key Concepts Practiced
- Printing structured console output in Node.js using `console.log()`
- Distinguishing between quoted string literals and evaluated arithmetic expressions
- Identifying and fixing `SyntaxError` and `ReferenceError` issues step by step
- Running JavaScript inside the browser via `<script>` tags and inspecting output in DevTools Console

## Optional Practice Exercises
Completed alongside the main quest for hands-on reinforcement:
- `frame.js` - Wraps card details inside a uniform ASCII border using `console.log`.
- `riddle.js` and `riddle.html` - Explores execution order, `ReferenceError`, and browser Console output.
- `prediction.txt` and `result.txt` - Documents the initial output prediction, actual result, and how execution stops upon an error.
- `console-index-hello.png` - Console screenshot from the browser exercise (`index.html` and `hello.js`), renamed to avoid filename collision.
- `console-riddle.png` - Console screenshot from the riddle exercise (`riddle.html` and `riddle.js`) showing `Uncaught ReferenceError: consol is not defined` at `riddle.js:6`.
- Additional practice files: `hello.js`, `quotes.js`, `cracks.js`, `index.html`, `err1.js` through `err4.js`, `errors.txt`, `path.txt`, and `s01/where.js`.

## File Naming Note
Because two exercises in the same `10x-js` directory referenced `console.png` and would overwrite each other, distinct filenames were used to keep both outputs intact:
- `console-index-hello.png` for the browser console output with `index.html` and `hello.js`
- `console-riddle.png` for the browser console output with `riddle.html` and `riddle.js`