function crosswordSolver(puzzle, words) {
    if (typeof puzzle !== 'string' || !Array.isArray(words)) {
        console.log('Error');
        return;
    }

    if (!words.every((word) => typeof word === 'string' && word.length > 0)) {
        console.log('Error');
        return;
    }

    if (new Set(words).size !== words.length) {
        console.log('Error');
        return;
    }

    const grid = parseGrid(puzzle);
    if (!grid) {
        console.log('Error');
        return;
    }

    const originalGrid = grid.map((row) => row.slice());
    const slots = findSlots(grid);

    if (!slots || slots.length !== words.length) {
        console.log('Error');
        return;
    }

    const usedWords = new Set();
    const state = { count: 0, firstSolution: null };

    solve(grid, originalGrid, slots, words, usedWords, state);

    if (state.count !== 1 || !state.firstSolution) {
        console.log('Error');
        return;
    }

    console.log(formatGrid(state.firstSolution));
}

function parseGrid(puzzle) {
    if (!puzzle || puzzle.trim().length === 0) return null;

    const rows = puzzle.split('\n').filter(row => row.length > 0);

    if (rows.length === 0 || rows[0].length === 0) {
        return null;
    }

    if (!rows.every((row) => row.length === rows[0].length)) {
        return null;
    }

    const grid = [];

    for (let i = 0; i < rows.length; i++) {
        const rowArr = rows[i].split('');

        if (!rowArr.every((char) => /^[0-9.]$/.test(char))) {
            return null;
        }

        grid.push(rowArr);
    }

    return grid;
}

function findSlots(grid) {
    const slots = [];
    const rows = grid.length;
    const cols = grid[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const char = grid[r][c];

            if (!/^[1-9]$/.test(char)) continue;

            const expectedSlots = parseInt(char, 10);
            let slotsFoundAtCell = 0;

            const isAcrossStart = (c === 0 || grid[r][c - 1] === '.') && c + 1 < cols && grid[r][c + 1] !== '.';
            if (isAcrossStart) {
                const currentSlotCells = [];
                let tempC = c;

                while (tempC < cols && grid[r][tempC] !== '.') {
                    currentSlotCells.push({ row: r, col: tempC });
                    tempC++;
                }

                if (currentSlotCells.length >= 2) {
                    slots.push({
                        direction: 'across',
                        length: currentSlotCells.length,
                        cells: currentSlotCells
                    });
                    slotsFoundAtCell++;
                }
            }

            const isDownStart = (r === 0 || grid[r - 1][c] === '.') && r + 1 < rows && grid[r + 1][c] !== '.';
            if (isDownStart) {
                const currentSlotCells = [];
                let tempR = r;

                while (tempR < rows && grid[tempR][c] !== '.') {
                    currentSlotCells.push({ row: tempR, col: c });
                    tempR++;
                }

                if (currentSlotCells.length >= 2) {
                    slots.push({
                        direction: 'down',
                        length: currentSlotCells.length,
                        cells: currentSlotCells
                    });
                    slotsFoundAtCell++;
                }
            }

            if (slotsFoundAtCell !== expectedSlots) {
                return null;
            }
        }
    }

    return slots;
}

function isValidPlacement(grid, slot, word) {
    if (word.length !== slot.length) {
        return false;
    }

    for (let i = 0; i < word.length; i++) {
        const { row, col } = slot.cells[i]
        const currentCell = grid[row][col]

        if (currentCell >= '0' && currentCell <= '9') {
            continue;
        }

        if (currentCell != word[i]) {
            return false;
        }
    }

    return true
}

function placeWord(grid, slot, word) {
    for (let i = 0; i < slot.cells.length; i++) {
        const { row, col } = slot.cells[i];
        grid[row][col] = word[i];
    }
}

function removeWord(grid, slot, word, originalGrid, slots) {
    for (let i = 0; i < slot.cells.length; i++) {
        const { row, col } = slot.cells[i];

        if (grid[row][col] !== word[i]) {
            continue;
        }

        let usedByAnotherPlacedSlot = false;

        for (let s = 0; s < slots.length; s++) {
            const otherSlot = slots[s];
            if (otherSlot === slot) continue;

            const includesCell = otherSlot.cells.some((cell) => cell.row === row && cell.col === col);
            if (!includesCell) continue;

            const otherSlotLooksPlaced = otherSlot.cells.every(({ row: rr, col: cc }) => /^[A-Za-z]$/.test(grid[rr][cc]));

            if (otherSlotLooksPlaced) {
                usedByAnotherPlacedSlot = true;
                break;
            }
        }

        if (!usedByAnotherPlacedSlot) {
            grid[row][col] = originalGrid[row][col];
        }
    }
}

function solve(grid, originalGrid, slots, words, usedWords, state) {
    if (state.count > 1) {
        return;
    }

    const nextSlot = slots.find((slot) =>
        slot.cells.some(({ row, col }) => !/^[A-Za-z]$/.test(grid[row][col]))
    );

    if (!nextSlot) {
        state.count += 1;
        if (state.count === 1) {
            state.firstSolution = grid.map((row) => row.slice());
        }
        return;
    }

    for (let i = 0; i < words.length; i++) {
        const word = words[i];

        if (usedWords.has(word)) continue;
        if (!isValidPlacement(grid, nextSlot, word)) continue;

        placeWord(grid, nextSlot, word);
        usedWords.add(word);

        solve(grid, originalGrid, slots, words, usedWords, state);

        removeWord(grid, nextSlot, word, originalGrid, slots);
        usedWords.delete(word);

        if (state.count > 1) {
            return;
        }
    }
}

function formatGrid(grid) {
    return grid.map((row) => row.join('')).join('\n');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        crosswordSolver,
        parseGrid,
        findSlots,
        isValidPlacement,
        placeWord,
        removeWord,
        solve,
        formatGrid
    };
}

