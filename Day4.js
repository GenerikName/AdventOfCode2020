/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input4.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual passports.
// Blank lines separate one passport from another.
const passports = cleanedInput.split(/\r?\n\s*\r?\n/);

// Define the required passport fields.
// The cid field is excluded because it is optional.
const requiredFields = [
    'byr',
    'iyr',
    'eyr',
    'hgt',
    'hcl',
    'ecl',
    'pid'
];

// Create a counter for the number of valid passports.
let validCount = 0;

// Loop through each passport in the input.
for (const passport of passports) {

    // Split the passport into individual key:value pairs.
    // This handles fields separated by spaces or newlines.
    const fields = passport.split(/\s+/);

    // Create an array containing the field names.
    const fieldNames = fields.map(field => {
        return field.split(':')[0];
    });

    // Check whether every required field exists in the passport.
    const isValid = requiredFields.every(field => {
        return fieldNames.includes(field);
    });

    // If all required fields are present, the passport is valid.
    if (isValid) {

        // Increase the valid passport counter.
        validCount++;
    }
}

// Print the total number of valid passports.
console.log('Valid passports:', validCount);