/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input3.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual rows.
// Each row represents one horizontal section of the map.
const map = cleanedInput.split(/\r?\n/);

// Get the width of each row.
// We use this to determine where the map repeats.
const width = map[0].length;

// Get the total number of rows in the map.
const height = map.length;

// Define our movement instructions.
const right = 3;
const down = 1;

// Start at the top-left corner.
// JavaScript array indexes begin at zero.
let row = 0;
let column = 0;

// Create a counter for the number of trees encountered.
let treeCount = 0;

// Continue while we are still inside the map vertically.
while (row < height) {

    // Use modulo (%) to wrap the column around
    // when we reach the right edge of the map.
    const wrappedColumn = column % width;

    // Check the current map position.
    if (map[row][wrappedColumn] === '#') {

        // We found a tree, so increase the counter.
        treeCount++;

    }

    // Move right by 3 positions.
    column += right;

    // Move down by 1 row.
    row += down;

}

// Print the total number of trees encountered.
console.log('Trees encountered:', treeCount);