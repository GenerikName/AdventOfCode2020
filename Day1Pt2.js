
/*
 * Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
 */

// This lets Node.js read our puzzle input file.
const fs = require('fs');

// path.join() creates a reliable file path.
const path = require('path');

// The target sum required by the puzzle.
const target = 2020;

// Read the puzzle input from input.txt.
const input = fs.readFileSync(
    path.join(__dirname, 'input.txt'),
    'utf8'
);

// Remove unnecessary whitespace.
const cleanedInput = input.trim();

// Convert the text into an array of numbers.
const numbers = cleanedInput.split(/\s+/).map(Number);

// Create a variable to track whether we found
// three numbers that add up to 2020.
let found = false;

// First loop: select the first number.
for (let i = 0; i < numbers.length; i++) {

    // Second loop: select a different second number.
    // Starting at i + 1 prevents us from using
    // the same array entry twice.
    for (let j = i + 1; j < numbers.length; j++) {

        // Third loop: select a different third number.
        // Starting at j + 1 ensures that all three
        // selected entries have different positions.
        for (let k = j + 1; k < numbers.length; k++) {

            // Get the three selected numbers.
            const first = numbers[i];
            const second = numbers[j];
            const third = numbers[k];

            // Check whether all three numbers add up to 2020.
            if (first + second + third === target) {

                // Multiply the three matching numbers.
                const result = first * second * third;

                // Display the matching numbers.
                console.log('Matching numbers:', first, second, third);

                // Display their sum.
                console.log('Sum:', first + second + third);

                // Display the final multiplication result.
                console.log('Final answer:', result);

                // Mark the problem as solved.
                found = true;

                // Stop searching once a valid combination is found.
                break;
            }
        }

        // Stop the second loop if a solution was found.
        if (found) {
            break;
        }
    }

    // Stop the first loop if a solution was found.
    if (found) {
        break;
    }
}

// Display a message if no matching combination exists.
if (!found) {
    console.log('No three numbers adding up to 2020 were found.');
}