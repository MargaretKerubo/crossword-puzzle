# Crossword Solver: Detailed Walkthrough

## Purpose

This solver takes:
- A puzzle grid string
- A list of words

It tries to fill the grid so every slot is matched by exactly one word, while respecting crossing-letter constraints.

If there is:
- No valid solution, it prints `Error`
- More than one valid solution, it prints `Error`
- Exactly one valid solution, it prints the solved grid

---

## Input Model

### Puzzle format

The puzzle is a multi-line string where each character means:

- `.`: blocked cell (cannot contain letters)
- `0`: empty fillable cell
- `1` to `9`: slot-start marker; digit says how many slots start at this cell

### Words format

An array of strings, for example:

Duplicate words are rejected.

---

## High-Level Flow

Entry function: `crosswordSolver(puzzle, words)`

1. Validate basic input types and words list.
2. Parse puzzle text into a 2D array (`parseGrid`).
3. Find all across/down slots (`findSlots`).
4. Ensure slot count equals word count.
5. Run recursive backtracking (`solve`).
6. Accept only one unique solution.
7. Print solved grid (`formatGrid`) or `Error`.

---

## Function-by-Function Explanation

## 1) `crosswordSolver(puzzle, words)`

Responsibilities:
- Guards against invalid input early.
- Creates `originalGrid` snapshot for safe undo behavior.
- Initializes solving state:
  - `usedWords`: prevents reusing the same word in one attempt
  - `state.count`: number of discovered solutions
  - `state.firstSolution`: snapshot of the first valid result
- Calls `solve(...)`
- Applies final rule: exactly one solution is required.

Why this matters:
- It centralizes all pass/fail decisions and output behavior.

---

## 2) `parseGrid(puzzle)`

Responsibilities:
- Splits puzzle string by newline into rows.
- Verifies all rows have identical length.
- Verifies each character is only `[0-9.]`.
- Returns `grid[row][col]` as a 2D character array.

Returns `null` when invalid.

Why this matters:
- Solving logic depends on clean rectangular grid data.

---

## 3) `findSlots(grid)`

Responsibilities:
- Scans every cell for digit markers (`1`-`9`).
- For each marker cell, tries to detect:
  - Across slot (to the right, until `.` or boundary)
  - Down slot (downward, until `.` or boundary)
- Only slots length >= 2 are accepted.
- Validates that number of discovered starts at that cell equals marker digit.

Returns `null` if marker expectation is violated.


---

## 4) `isValidPlacement(grid, slot, word)`

Responsibilities:
- Ensures `word.length === slot.length`.
- For each slot cell:
  - If current cell already has a letter, that letter must match the word letter.
  - If it differs, placement is invalid.


---

## 5) `placeWord(grid, slot, word)`

Responsibilities:
- Writes each character of `word` into corresponding slot cell.

Why this matters:
- Applies one candidate decision during search.

---

## 6) `removeWord(grid, slot, word, originalGrid, slots)`

Responsibilities:
- Undo a previous placement during backtracking.
- For each cell of the removed word:
  - If another fully placed slot still depends on that cell, keep the letter.
  - Otherwise restore original puzzle value from `originalGrid`.

Critical nuance:
- You cannot blindly reset all cells to `0`, because a crossing word may still own shared letters.
- Restoring from `originalGrid` also preserves original digit markers when needed.

Why this matters:
- Correct undo is the backbone of reliable backtracking.

---

## 7) `solve(grid, originalGrid, slots, words, usedWords, state)`

Responsibilities:
- Depth-first search across slot assignments.
- Stops early when more than one solution is found (`state.count > 1`).

It works by:

1. Finding next unfilled slot (a slot with at least one non-letter cell).
2. If none exists, a full valid solution was built:
   - Increment `state.count`
   - Save first solution snapshot
3. Otherwise iterate through all words:
   - Skip already used words
   - Skip invalid placements (`isValidPlacement`)
   - Place word
   - Mark as used
   - Recurse
   - Undo (`removeWord`)
   - Unmark word

Why this matters:
- This is where solvability is decided.

---

## 8) `formatGrid(grid)`

Responsibilities:
- Joins each row into a string
- Joins rows by newline

Why this matters:
- Produces the exact required output format.

---

## Testing 

Your test files are a quick safety check for the solver.

- The full test file checks each function to make sure every step still works.
- `removeWord.test.js` checks the undo behavior during backtracking, especially at crossing cells.

In short, tests help you confirm the solver still works after changes and catch mistakes early.

Run example:

```bash
node removeWord.test.js
```

---

## How To Run

From the project folder (`/home/fian/frihk/crossword`), you have two simple options.

Option 1: In the `runSolver.js` change the puzzle and the word variable to what you want to test with:

```js
const { crosswordSolver } = require('./crosswordSolver');

const puzzle = '2001\n0..0\n1000\n0..0';
const words = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(puzzle, words);
```

Run it:

```bash
node runSolver.js
```

Option 2: Run in one command:

```bash
node -e "const { crosswordSolver } = require('./crosswordSolver'); const puzzle='2001\n0..0\n1000\n0..0'; const words=['casa','alan','ciao','anta']; crosswordSolver(puzzle, words);"
```


If the puzzle is invalid, unsolvable, or has multiple solutions, output is:

```txt
Error
```

