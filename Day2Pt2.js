/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
 */

// Import Node.js's built in File System module.
// We use it to read the puzzle input from a text file.
const fs = require('fs');

// Import the Path module.
// This helps us construct the correct file path.
const path = require('path');

// Read the puzzle input from input2.txt.
// __dirname refers to the directory containing this file.
// UTF-8 encoding allows us to read the file as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input2.txt'),
    'utf8'
);

// Remove unnecessary whitespace from the input.
const cleanedInput = input.trim();

// Split the input into individual password entries.
// Each line represents one password and its policy.
const lines = cleanedInput.split(/\r?\n/);

// Create a counter to track valid passwords.
let validPasswords = 0;

// Process each password entry individually.
lines.forEach(function (line) {

    // Extract the policy information using a regular expression.
    const match = line.match(/^(\d+)-(\d+)\s+([a-zA-Z]):\s+(\S+)$/);

    // Check that the line follows the expected format.
    if (!match) {
        console.log('Invalid input format:', line);
        return;
    }

    // Convert the two positions from strings into numbers.
    const position1 = Number(match[1]);
    const position2 = Number(match[2]);

    // Extract the required letter.
    const requiredLetter = match[3];

    // Extract the actual password.
    const password = match[4];

    // Therefore, subtract 1 from each position.
    const character1 = password.charAt(position1 - 1);
    const character2 = password.charAt(position2 - 1);

    // Check whether the first position contains the required letter.
    const firstMatches = character1 === requiredLetter;

    // Check whether the second position contains
    // the required letter.
    const secondMatches = character2 === requiredLetter;

    // XOR  means exactly one condition must be true.
    if (firstMatches !== secondMatches) {

        // Increase the valid password counter.
        validPasswords++;

    }

});

// Display the total number of valid passwords.
console.log('Valid passwords:', validPasswords);