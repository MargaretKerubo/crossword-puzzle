function crosswordSolver(puzzle, words) {
    // input validation
    if (typeof puzzle !== 'string' || !Array.isArray(words)) {
        console.log('Error')
        return
    }

    // check for duplicate words
    if (new Set(words).size !== words.length) {
        console.log('Error')
        return 
    }

    const grid = parseGrid(puzzle)
    if (grid === null) {
        console.log('Error')
        return
    }

    const slots = findSlots(grid)
    if (slots === null || slots.length !== words.length) {
        console.log('Error')
        return
    }
}

function parseGrid(puzzle) {
    // check for empty input
    if (puzzle.length === 0) return null;

    // split the string on the \n char
    const rows = puzzle.split("\n")

    // check that all rows are same length
    if (!rows.every(row => row.length === rows[0].length)) {
        return null
    }

    const grid = []

    for (let i = 0; i < rows.length; i++) {
        // split each row entry into individual chars
        const rowArr = rows[i].split("")
        
        // check that chars are only digits(0-9) or '.'
        if (!rowArr.every(char => /^[0-9.]$/.test(char))) {
            return null
        }

        grid.push(rowArr)  
    }

    return grid
}

function findSlots(grid) {
    const slots = [];
    const rows = grid.length;
    const cols = grid[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const char = grid[r][c];
            
            if (char === '.' || char === '0') continue;

            const expectedSlots = parseInt(char);
            let slotsFoundAtCell = 0;

            // Check if next char is a digit
            if (c + 1 < cols && grid[r][c + 1] !== '.') {
                const currentSlotCells = [];
                let tempC = c;
                
                // Check across 
                while (tempC < cols && grid[r][tempC] !== '.') {
                    currentSlotCells.push({ row: r, col: tempC });
                    tempC++;
                }

                // check slot length >= 2
                if (currentSlotCells.length >= 2) {
                    slots.push({
                        direction: 'across',
                        length: currentSlotCells.length,
                        cells: currentSlotCells
                    });
                    slotsFoundAtCell++;
                }
            }

            // Check down (Vertical)
            if (r + 1 < rows && grid[r + 1][c] !== '.') {
                const currentSlotCells = [];
                let tempR = r;
                
                // Check for boundary or a dot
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

            // Check if digit matches initial valid slots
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