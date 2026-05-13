// To run this, you may need to add 'module.exports = crosswordSolver;' 
// to the bottom of crosswordSolver.js or just paste this below the code.
const { crosswordSolver } = require('./crosswordSolver.js');

// ... rest of your runTest function and test cases ...
const runTest = (name, puzzle, words, expectedFormat) => {
    console.log(`Testing: ${name}`);
    console.log("-----------------------------------------");
    // Since the function prints to console, we override console.log temporarily 
    // to capture the output for comparison.
    let output = "";
    const originalLog = console.log;
    console.log = (msg) => { output += msg; };

    crosswordSolver(puzzle, words);

    console.log = originalLog; // Restore console
    
    const passed = output.trim() === expectedFormat.trim();
    console.log(passed ? "✅ PASSED" : "❌ FAILED");
    if (!passed) {
        console.log(`Expected:\n${expectedFormat}`);
        console.log(`Got:\n${output}`);
    }
    console.log("\n");
};

// --- TEST CASES ---

// 1. Official Example
runTest("Official Example Case", 
    `2001\n0..0\n1000\n0..0`, 
    ["casa", "alan", "ciao", "anta"], 
    `casa\ni..l\nanta\no..n`
);

// 2. Input Validation: Not a string
runTest("Invalid Input: Puzzle is Number", 
    123, 
    ["word"], 
    "Error"
);

// 3. Input Validation: Duplicate Words
runTest("Invalid Input: Duplicate Words", 
    `200\n0..\n0..`, 
    ["casa", "casa"], 
    "Error"
);

// 4. Grid Validation: Inconsistent Row Lengths
runTest("Malformed Grid: Row Lengths", 
    `200\n00\n000`, 
    ["cat", "dog"], 
    "Error"
);

// 5. Grid Validation: Invalid Characters
runTest("Malformed Grid: Forbidden Chars", 
    `200\n0$0\n000`, 
    ["cat", "dog"], 
    "Error"
);

// 6. Slot Validation: Digit doesn't match starts
runTest("Slot Mismatch: Digit is 2 but only 1 path", 
    `200\n...\n...`, 
    ["cat", "dog"], 
    "Error"
);

// 7. Solver: No Solution
runTest("Unsolvable: No valid placement", 
    `200\n0..\n0..`, 
    ["zaza", "zizi"], 
    "Error"
);

// 8. Solver: Multiple Solutions (Ambiguity)
// This grid is a simple 2x2 where 'at' and 'it' could be swapped
runTest("Ambiguous: Multiple solutions", 
    `20\n0.`, 
    ["at", "it"], 
    "Error"
);

// 9. Words/Slots Mismatch
runTest("Count Mismatch: 3 words for 2 slots", 
    `200\n0..\n0..`, 
    ["cat", "dog", "bird"], 
    "Error"
);