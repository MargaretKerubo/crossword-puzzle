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