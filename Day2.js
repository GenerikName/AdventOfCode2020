
/*
 * Node.js File System:
 * https://nodejs.org/api/fs.html
 *
 * Node.js Path:
 * https://nodejs.org/api/path.html
 *
 * MDN String split():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 *
 * MDN String match():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
 *
 * MDN Array forEach():
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
 */

// We use this module to read our puzzle input file.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Read the contents of input2.txt.
// __dirname refers to the folder containing this file.
// 'utf8' tells Node.js to read the file as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input2.txt'),
    'utf8'
);

// Remove whitespace from the beginning and end
// of the entire input.
const cleanedInput = input.trim();

// Split the input into individual lines.
// Each line represents one password policy.
const lines = cleanedInput.split(/\r?\n/);

// Create a counter to track valid passwords.
let validPasswords = 0;

// Loop through every password policy.
lines.forEach(function (line) {

    // The \d+ pattern matches one or more digits.
    // \s+ matches one or more whitespace characters.
    // ([a-zA-Z]) matches a single letter.
    const match = line.match(/^(\d+)-(\d+)\s+([a-zA-Z]):\s+(\S+)$/);

    // Make sure the line follows the expected format.
    if (!match) {
        console.log('Invalid input format:', line);
        return;
    }

    // Convert the minimum and maximum values into numbers.
    const minimum = Number(match[1]);
    const maximum = Number(match[2]);

    // Extract the required letter.
    const requiredLetter = match[3];

    // Extract the actual password.
    const password = match[4];

    // Count how many times the required letter
    // appears in the password.
    //
    // split() separates the password wherever
    // the required letter appears.
    //
    // Subtracting one gives the number of occurrences.
    const letterCount = password.split(requiredLetter).length - 1;

    // Check whether the letter count is within
    // the minimum and maximum allowed values.
    if (letterCount >= minimum && letterCount <= maximum) {

        // The password is valid, so increase the counter.
        validPasswords++;

    }

});

// Display the total number of valid passwords.
console.log('Valid passwords:', validPasswords);