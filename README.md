# Crossword Solver

A JavaScript function that solves empty crossword puzzles by filling them with a given list of words.

## Description

The `crosswordSolver` function takes an empty crossword puzzle represented as a string and a list of words, then fills the puzzle with those words following crossword rules. The function ensures that the solution is unique and valid.

## Function Signature

```javascript
crosswordSolver(emptyPuzzle, words)
```

### Parameters

- **emptyPuzzle** (string): A string representation of the empty puzzle with the following rules:
  - Each character is either a number, a `.`, or a `\n`
  - A **number** represents how many words start from that specific position
  - A **`.`** represents a space that does not need to be filled
  - `\n` separates rows of the puzzle

- **words** (array): An array of strings containing the words to fill in the puzzle
  - No duplicate words are allowed
  - All words must be used exactly once

### Output

The function prints to the console:
- A string representing the solved puzzle with words filled in, OR
- `'Error'` if the puzzle cannot be solved uniquely or input conditions are not met

## Rules and Validation

The function prints `'Error'` in the following cases:
- The puzzle does not have a unique solution
- Multiple solutions exist
- No valid solution exists
- The list of words contains duplicates
- Invalid input format
- Not all words can be placed in the puzzle

## Examples

### Example 1: Basic Crossword

```javascript
const emptyPuzzle = `2001
0..0
1000
0..0`;

const words = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(emptyPuzzle, words);
```

**Output:**
```
casa
i..l
anta
o..n
```

**Explanation:**
- '2' at position (0,0) indicates 2 words start there: "casa" (horizontal) and "ciao" (vertical)
- '1' at position (2,0) indicates 1 word starts there: "anta" (horizontal)
- '1' at position (0,3) indicates 1 word starts there: "alan" (vertical)

### Example 2: Error Case - No Solution

```javascript
const emptyPuzzle = `100
0.0
000`;

const words = ['test', 'exam', 'code'];

crosswordSolver(emptyPuzzle, words);
```

**Output:**
```
Error
```


## How It Works

1. **Parse the puzzle**: Convert the string representation into a grid structure
2. **Identify word slots**: Find all horizontal and vertical positions where words can be placed
3. **Validate inputs**: Check for duplicates and valid puzzle format
4. **Backtracking algorithm**: Try placing words in different combinations
5. **Uniqueness check**: Ensure only one valid solution exists
6. **Output result**: Print the solved puzzle or 'Error'

## File Structure

```
crosswordSolver.js    # Main implementation file
README.md            # This file
```

## Usage

1. Import or include the `crosswordSolver` function
2. Define your empty puzzle as a string
3. Prepare your list of words as an array
4. Call the function:

```javascript
const puzzle = `2001
0..0
1000
0..0`;

const wordList = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(puzzle, wordList);
```

## Implementation Notes

- The function uses a backtracking algorithm to explore possible word placements
- It checks for intersecting letters to ensure words share common letters at crossing points
- The solution must be unique - multiple valid solutions result in an error
- All words in the list must be used exactly once in the puzzle

## Error Handling

The function is robust and handles various edge cases:
- Invalid puzzle format
- Insufficient or excess words
- Incompatible word lengths
- Words that don't fit the puzzle structure
- Multiple possible solutions
- No possible solutions

## Run the program by :
```
npx serve 
```
or use Live server 

## created by :
-younesse amazzal
-Ayyoub outrgua
-MOHAMMED EL GHAMARI


### if you would see solve how it work
---copy the code in the bolow instead of origin solve function 
```
function solve(slotIndex, availableWords) {

    console.log(
        `\n➡️ solve(slotIndex=${slotIndex}, words=[${availableWords.join(',')}])`
    );

    if (solutionsCount > 1) {
        console.log("⛔ Stopping: more than one solution found");
        return;
    }

    // Reached the end of all slots
    if (slotIndex === slots.length) {
        solutionsCount++;
        finalGridState = grid.map(row => row.join('')).join('\n');
        console.log("🎉 Complete solution found:");
        console.log(finalGridState);
        return;
    }

    const currentSlot = slots[slotIndex];
    console.log(
        `🔍 Trying Slot ${slotIndex}: (r=${currentSlot.r}, c=${currentSlot.c}, dir=${currentSlot.dir})`
    );

    for (let i = 0; i < availableWords.length; i++) {
        const word = availableWords[i];
        console.log(`   → Trying word: "${word}"`);

        if (canPlace(currentSlot, word)) {
            console.log(`      ✔ canPlace OK → Placing "${word}" in Slot ${slotIndex}`);

            const backup = placeWord(currentSlot, word);

            const nextWords = [...availableWords];
            nextWords.splice(i, 1);

            solve(slotIndex + 1, nextWords);

            console.log(`      ↩️ RESTORE after trying "${word}"`);
            restoreGrid(backup);

        } else {
            console.log(`      ❌ canPlace FAILED → Cannot place "${word}"`);
        }
    }

    console.log(`↩️ Backtracking from Slot ${slotIndex}`);
}
```
