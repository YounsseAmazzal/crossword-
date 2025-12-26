// A JavaScript function that solves empty crossword puzzles by filling them with a given list of words.
function crosswordSolver(puzzle, words) {
    if (typeof puzzle !== 'string' || !Array.isArray(words)) {
        console.log('Error');
        return;
    }
    if (puzzle.length === 0 || words.length === 0 || new Set(words).size !== words.length) {
        console.log('Error');
        return;
    }
    for (const word of words) {
        if (/[^a-z]/ig.test(word)) {
            console.log('Error');
            return;
        }
    }
    if (/[^0-2.\n]/g.test(puzzle) || (!puzzle.includes("1") && !puzzle.includes("2"))) {
        console.log('Error');
        return;
    }
    const rows = puzzle.split('\n');
    const height = rows.length;
    const width = rows[0].length;
    const grid = rows.map(row => row.split(''));
    let totalWordCount = 0;
    for (let r = 0; r < height; r++) {
        if (rows[r].length !== width) {
            console.log('Error');
            return;
        }
        for (let c = 0; c < width; c++) {
            const val = parseInt(grid[r][c]);
            if (!isNaN(val)) {
                totalWordCount += val;
            }
        }
    }
    if (totalWordCount !== words.length) {
        console.log('Error');
        return;
    }
    // Scan grid to find start points ('1', '2'), validate, and map to 'slots'.
    const slots = [];
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            const cell = grid[r][c];
            if (['1', '2'].includes(cell)) {
                if ((cell === '2' && (r === height - 1 || c === width - 1)) ||
                (cell === '2' && ((r-1 > 0 && grid[r-1][c] !== ".") || (c-1 > 0 && grid[r][c-1] !== ".")))) {
                    console.log('Error');
                    return;
                }
                if ((c === 0 || grid[r][c - 1] === '.') && (c + 1 < width && grid[r][c + 1] !== '.')) {
                    let len = 0;
                    for (let k = c; k < width && grid[r][k] !== '.'; k++) {
                        len++;
                    }
                    slots.push({ r, c, len, dir: 'H' });
                }


                if ((r === 0 || grid[r - 1][c] === '.') && (r + 1 < height && grid[r + 1][c] !== '.')) {
                    let len = 0;
                    for (let k = r; k < height && grid[k][c] !== '.'; k++) {
                        len++;
                    }
                    slots.push({ r, c, len, dir: 'V' });
                }
            }
        }
    }
    if (slots.length !== words.length) {
        console.log('Error');
        return;
    }
    let solutionsCount = 0;
    let finalGridState = null;
    function canPlace(slot, word) {
        if (word.length !== slot.len) return false;

        for (let i = 0; i < word.length; i++) {
            let r = slot.r + (slot.dir === 'V' ? i : 0);
            let c = slot.c + (slot.dir === 'H' ? i : 0);

            const currentCell = grid[r][c];
            const isNumber = !isNaN(parseInt(currentCell));

            if (!isNumber && currentCell !== word[i]) {
                return false;
            }
        }
        return true;
    }
    function placeWord(slot, word) {
        let backup = [];
        for (let i = 0; i < word.length; i++) {
            let r = slot.r + (slot.dir === 'V' ? i : 0);
            let c = slot.c + (slot.dir === 'H' ? i : 0);

            backup.push({ r, c, val: grid[r][c] });
            grid[r][c] = word[i];
        }
        return backup;
    }
    function restoreGrid(backup) {
        for (const cell of backup) {
            grid[cell.r][cell.c] = cell.val;
        }
    }

    /*Recursive backtracking function that attempts to fill the grid,
     ensuring a unique solution exists before printing the result
      or 'Error'.*/
    function solve(slotIndex, availableWords) {
        if (solutionsCount > 1) return;
        if (slotIndex === slots.length) {
            solutionsCount++;
            finalGridState = grid.map(row => row.join('')).join('\n');
            return;
        }
        const currentSlot = slots[slotIndex];
        for (let i = 0; i < availableWords.length; i++) {
            const word = availableWords[i];
            if (canPlace(currentSlot, word)) {
                const backup = placeWord(currentSlot, word);
                const nextWords = [...availableWords];
                nextWords.splice(i, 1);
                solve(slotIndex + 1, nextWords);
                restoreGrid(backup);
            }
        }
    }
    solve(0, words);
    if (solutionsCount === 1) {
        for (let i = 0; i < finalGridState.length; i++) {
            for (let j = 0; j < finalGridState[i].length; j++) {
                if (finalGridState[i][j] === "0" || finalGridState[i][j] === "1" || finalGridState[i][j] === "2") {
                    console.log('Error');
                    return;
                }
            }
        }
        console.log(finalGridState);
    } else {
        console.log('Error');
    }
}