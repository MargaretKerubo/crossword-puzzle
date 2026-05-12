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