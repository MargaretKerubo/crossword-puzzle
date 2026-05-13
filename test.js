const assert = require('assert');
const {
    crosswordSolver,
    parseGrid,
    findSlots,
    isValidPlacement,
    placeWord,
    removeWord,
    solve,
    formatGrid
} = require('./crosswordSolver');

const captureLogs = (fn) => {
    const logs = [];
    const originalLog = console.log;
    console.log = (...args) => logs.push(args.join(' '));
    try {
        fn();
    } finally {
        console.log = originalLog;
    }
    return logs.join('\n');
};

// parseGrid
assert.deepStrictEqual(parseGrid('..\n..'), [['.', '.'], ['.', '.']]);
assert.strictEqual(parseGrid('..\n...'), null);
assert.strictEqual(parseGrid('.A\n..'), null);

// findSlots
assert.deepStrictEqual(findSlots([['.', '.'], ['.', '.']]), []);
assert.strictEqual(findSlots([['1', '.'], ['.', '.']]), null);

// isValidPlacement
const testSlot = {
    direction: 'across',
    length: 2,
    cells: [
        { row: 0, col: 0 },
        { row: 0, col: 1 }
    ]
};
assert.strictEqual(isValidPlacement([['1', '1', '.']], testSlot, 'hi'), true);
assert.strictEqual(isValidPlacement([['h', '1', '.']], testSlot, 'hi'), true);
assert.strictEqual(isValidPlacement([['h', '1', '.']], testSlot, 'ai'), false);

// placeWord
const placeGrid = [['1', '1', '.']];
placeWord(placeGrid, testSlot, 'hi');
assert.deepStrictEqual(placeGrid, [['h', 'i', '.']]);

// removeWord without overlap
const removeGrid = [['h', 'i', '.']];
const removeOriginal = [['1', '1', '.']];
removeWord(removeGrid, testSlot, 'hi', removeOriginal, [testSlot]);
assert.deepStrictEqual(removeGrid, [['1', '1', '.']]);

// removeWord with overlapping slot
const overlappingGrid = [['h', 'x', '.'], ['.', 'x', '.']];
const overlappingOriginal = [['1', '1', '.'], ['.', '1', '.']];
const slotA = {
    direction: 'across',
    length: 2,
    cells: [
        { row: 0, col: 0 },
        { row: 0, col: 1 }
    ]
};
const slotB = {
    direction: 'down',
    length: 2,
    cells: [
        { row: 0, col: 1 },
        { row: 1, col: 1 }
    ]
};
removeWord(overlappingGrid, slotA, 'hx', overlappingOriginal, [slotA, slotB]);
assert.deepStrictEqual(overlappingGrid, [['1', 'x', '.'], ['.', 'x', '.']]);

// solve
const solveGrid = [['1', '1', '.']];
const solveOriginal = [['1', '1', '.']];
const solveSlots = [testSlot];
const state = { count: 0, firstSolution: null };
solve(solveGrid, solveOriginal, solveSlots, ['hi'], new Set(), state);
assert.strictEqual(state.count, 1);
assert.deepStrictEqual(state.firstSolution, [['h', 'i', '.']]);

// formatGrid
assert.strictEqual(formatGrid([['h', 'i', '.']]), 'hi.');

// crosswordSolver
assert.strictEqual(captureLogs(() => crosswordSolver('..\n..', [])).trim(), '..\n..');
assert.strictEqual(captureLogs(() => crosswordSolver('..\n..', ['a', 'a'])), 'Error');
assert.strictEqual(captureLogs(() => crosswordSolver(123, ['a'])), 'Error');

console.log('All tests passed.');
