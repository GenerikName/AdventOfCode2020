/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input5.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual boarding passes.
const boardingPasses = cleanedInput.split(/\r?\n/);

// Create an array to store all calculated seat IDs.
const seatIDs = [];

// Loop through each boarding pass.
for (const boardingPass of boardingPasses) {

    // Get the first seven characters representing the row.
    // Replace F with 0 and B with 1 to create a binary number.
    const rowBinary = boardingPass
        .slice(0, 7)
        .replace(/F/g, '0')
        .replace(/B/g, '1');

    // Convert the binary row number into a decimal number.
    const row = parseInt(rowBinary, 2);

    // Get the last three characters representing the column.
    // Replace L with 0 and R with 1 to create a binary number.
    const columnBinary = boardingPass
        .slice(7)
        .replace(/L/g, '0')
        .replace(/R/g, '1');

    // Convert the binary column number into a decimal number.
    const column = parseInt(columnBinary, 2);

    // Calculate the seat ID.
    // Multiply the row by 8 and add the column.
    const seatID = row * 8 + column;

    // Store the calculated seat ID in the array.
    seatIDs.push(seatID);

}

// Sort the seat IDs from lowest to highest.
seatIDs.sort((a, b) => a - b);

// Loop through the sorted seat IDs.
for (let i = 0; i < seatIDs.length - 1; i++) {

    // Check whether there is a gap of exactly 2 between
    // the current seat ID and the next seat ID.
    if (seatIDs[i + 1] - seatIDs[i] === 2) {

        // The missing seat ID is between the two seat IDs.
        const missingSeatID = seatIDs[i] + 1;

        // Print the missing seat ID.
        console.log('My seat ID:', missingSeatID);

        // Stop searching because we found the missing seat.
        break;
    }
}