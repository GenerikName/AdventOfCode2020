/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input9.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual numbers.
const numbers = cleanedInput.split(/\r?\n/).map(Number);

// Define the number of previous values to check.
const preambleLength = 25;

// Create a variable to store the first invalid number.
let invalidNumber = null;

// Loop through the numbers after the preamble.
for (let i = preambleLength; i < numbers.length; i++) {

    // Get the current number being checked.
    const currentNumber = numbers[i];

    // Create a variable to track whether a valid pair is found.
    let isValid = false;

    // Check the 25 numbers immediately before the current number.
    for (let j = i - preambleLength; j < i; j++) {

        // Check each number against the remaining numbers
        // in the preamble.
        for (let k = j + 1; k < i; k++) {

            // Add the two numbers together.
            const sum = numbers[j] + numbers[k];

            // Check whether the two numbers have different values
            // and their sum matches the current number.
            if (numbers[j] !== numbers[k] && sum === currentNumber) {

                // A valid pair was found.
                isValid = true;

                // Stop checking pairs for this number.
                break;
            }
        }

        // Stop checking if a valid pair was found.
        if (isValid) {
            break;
        }
    }

    // If no valid pair was found, this number is invalid.
    if (!isValid) {

        // Store the first invalid number.
        invalidNumber = currentNumber;

        // Stop searching because we found the answer.
        break;
    }
}

// Print the first number that does not follow the XMAS rule.
console.log('First invalid number:', invalidNumber);