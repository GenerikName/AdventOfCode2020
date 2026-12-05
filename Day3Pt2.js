
/*
 * Node.js Official Documentation:
 * - File System (fs):
 *   https://nodejs.org/api/fs.html
 * - CommonJS Modules (require):
 *   https://nodejs.org/api/modules.html
 *
 * MDN Web Docs:
 * - String.prototype.trim():
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * - String.prototype.split():
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * - Array.prototype.length:
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
 * - Array.prototype.map():
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 * - Array.prototype.reduce():
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
 * - Remainder (%) operator:
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
 * - for...of loops:
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
 * - while loops:
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while
 * - Template literals:
 *   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
 */

// Import Node.js file system module.
const fs = require('fs');

// Read the puzzle input from input3.txt.
// trim() removes unnecessary whitespace.
// split() separates the input into individual rows.
const map = fs.readFileSync('input3.txt', 'utf8')
    .trim()
    .split(/\r?\n/);

// Validate that the input is not empty.
if (map.length === 0 || map[0].length === 0) {
    throw new Error('The input file is empty.');
}

// Validate that every row has the same width
// and contains only valid map characters.
const mapWidth = map[0].length;

for (const row of map) {
    if (row.length !== mapWidth || !/^[.#]+$/.test(row)) {
        throw new Error('Invalid map input: check row lengths and characters.');
    }
}

// Get the total number of rows in the map.
const mapHeight = map.length;

// Define the five slopes required by Part 2.
// Each pair represents [right, down].
const slopes = [
    [1, 1],
    [3, 1],
    [5, 1],
    [7, 1],
    [1, 2]
];

function countTrees(right, down) {

    // Begin at the top-left corner of the map.
    let x = 0;
    let y = 0;

    // Initialize the tree counter.
    let trees = 0;

    // Move until the next step would take us past
    // the bottom of the map.
    while (y + down < mapHeight) {

        // Move right and down according to the slope.
        x += right;
        y += down;

        // The map repeats horizontally.
        // Modulo calculates the corresponding column
        // within the original map boundaries.
        const wrappedX = x % mapWidth;

        // Check whether the current position contains a tree.
        if (map[y][wrappedX] === '#') {
            trees++;
        }
    }

    // Return the number of trees encountered.
    return trees;
}

// Part 1 uses the slope Right 3, Down 1.
// The known Part 1 answer is 151.
const part1Answer = countTrees(3, 1);

console.log(`Right 3, Down 1: ${part1Answer} trees`);

// Compare the calculated result with the known answer.
if (part1Answer !== 151) {
    console.log(
        'WARNING: The Part 1 result does not match 151.'
    );
    console.log(
        'Check that input3.txt contains the correct puzzle input.'
    );
} else {
    console.log('Part 1 verification successful!');
}


// Calculate the number of trees for each slope.
// map() creates an array containing all five tree counts.
const results = slopes.map(([right, down]) => {

    // Count the trees for the current slope.
    const trees = countTrees(right, down);

    // Display the result.
    console.log(
        `Right ${right}, Down ${down}: ${trees} trees`
    );

    // Return the tree count for multiplication.
    return trees;
});

// Multiply all five tree counts together.
// reduce() combines the values into one final product.
// The initial value of 1 ensures correct multiplication.
const answer = results.reduce((total, trees) => {
    return total * trees;
}, 1);

// Display the final Part 2 answer.
console.log(`Part 2 Answer: ${answer}`);