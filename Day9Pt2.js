/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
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

        // Check each number against the remaining numbers.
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

// Create a variable to store the contiguous set of numbers.
let encryptionSet = null;

// Loop through the numbers to find a contiguous sequence.
for (let i = 0; i < numbers.length; i++) {

    // Start a new sequence and reset its total.
    let sum = 0;

    // Check consecutive numbers starting at the current position.
    for (let j = i; j < numbers.length; j++) {

        // Add the current number to the running total.
        sum += numbers[j];

        // Check whether the sequence contains at least two numbers
        // and adds up to the invalid number.
        if (sum === invalidNumber && j > i) {

            // Store the matching contiguous sequence.
            encryptionSet = numbers.slice(i, j + 1);

            // Stop searching because the sequence was found.
            break;

        }

        // Stop checking this sequence if the total exceeds
        // the invalid number.
        if (sum > invalidNumber) {
            break;
        }
    }

    // Stop searching if a matching sequence was found.
    if (encryptionSet !== null) {
        break;
    }
}

// Find the smallest number in the contiguous sequence.
const smallestNumber = Math.min(...encryptionSet);

// Find the largest number in the contiguous sequence.
const largestNumber = Math.max(...encryptionSet);

// Add the smallest and largest numbers together.
const encryptionWeakness = smallestNumber + largestNumber;

// Print the encryption weakness.
console.log('Encryption weakness:', encryptionWeakness);