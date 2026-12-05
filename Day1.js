
/*
 * Node.js File System:
 * https://nodejs.org/api/fs.html
 *
 * Node.js Path:
 * https://nodejs.org/api/path.html
 *
 * MDN Map:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 *
 * MDN String trim():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 *
 * MDN String split():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 *
 * MDN Number():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
 */

// The fs module allows us to read files from our computer.
const fs = require('fs');

// path.join() creates a file path that works across operating systems.
const path = require('path');

// Define the target number that our two entries must equal.
const target = 2020;

// Read the puzzle input from input.txt.
// __dirname represents the directory containing this JavaScript file.
// 'utf8' tells Node.js to read the file as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input.txt'),
    'utf8'
);

// Remove unnecessary whitespace from the beginning and end.
const cleanedInput = input.trim();

// split(/\s+/) separates the input wherever whitespace occurs.
// Number converts each text entry into a numerical value.
const numbers = cleanedInput.split(/\s+/).map(Number);

// Create a Map to remember numbers we have already visited.
// A Map stores key-value pairs.
const seen = new Map();

// Create a variable to track whether we found a matching pair.
let found = false;

// Loop through every number.
for (const number of numbers) {

    // Calculate the number we need to reach 2020.
    const complement = target - number;

    // Check whether the required complementary number
    // has already appeared in the Map.
    if (seen.has(complement)) {

        // Multiply them to calculate the final answer.
        const result = number * complement;

        // Display the matching numbers.
        console.log('Matching numbers:', complement, 'and', number);

        // Display the multiplication result.
        console.log('Final answer:', result);

        // Mark the problem as solved.
        found = true;

        // Stop searching.
        break;
    }

    // Store the current number so future entries
    // can check whether they need this number.
    seen.set(number, true);
}

// If no matching pair was found, display a message.
if (!found) {
    console.log('No two numbers adding up to 2020 were found.');
}