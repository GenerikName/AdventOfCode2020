
/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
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

    // Create an object to store the passport field names and values.
    const passportData = {};

    // Loop through each field in the passport.
    for (const field of fields) {

        // Split each field into its name and value.
        const [key, value] = field.split(':');

        // Store the field and its corresponding value.
        passportData[key] = value;

    }

    // Check whether every required field exists in the passport.
    const hasRequiredFields = requiredFields.every(field => {
        return passportData[field] !== undefined;
    });

    // Skip passports that are missing required fields.
    if (!hasRequiredFields) {
        continue;
    }

    // Validate the birth year.
    // It must contain exactly four digits and be between 1920 and 2002.
    const birthYear = /^\d{4}$/.test(passportData.byr) &&
        Number(passportData.byr) >= 1920 &&
        Number(passportData.byr) <= 2002;

    // Validate the issue year.
    // It must contain exactly four digits and be between 2010 and 2020.
    const issueYear = /^\d{4}$/.test(passportData.iyr) &&
        Number(passportData.iyr) >= 2010 &&
        Number(passportData.iyr) <= 2020;

    // Validate the expiration year.
    // It must contain exactly four digits and be between 2020 and 2030.
    const expirationYear = /^\d{4}$/.test(passportData.eyr) &&
        Number(passportData.eyr) >= 2020 &&
        Number(passportData.eyr) <= 2030;

    // Validate the height.
    // The value must contain a number followed by cm or in.
    // Centimeters must be between 150 and 193.
    // Inches must be between 59 and 76.
    const height = /^(\d+)(cm|in)$/.exec(passportData.hgt);

    let validHeight = false;

    // Check the height unit and its corresponding valid range.
    if (height !== null) {

        // Convert the height number from a string to a number.
        const heightValue = Number(height[1]);

        // Check whether the height is measured in centimeters.
        if (height[2] === 'cm') {

            validHeight = heightValue >= 150 && heightValue <= 193;
        }

        // Check whether the height is measured in inches.
        if (height[2] === 'in') {

            validHeight = heightValue >= 59 && heightValue <= 76;
        }
    }

    // Validate the hair color.
    // It must start with # followed by exactly six hexadecimal characters.
    const hairColor = /^#[0-9a-f]{6}$/.test(passportData.hcl);

    // Validate the eye color.
    // It must match one of the seven accepted eye colors.
    const eyeColor = [
        'amb',
        'blu',
        'brn',
        'gry',
        'grn',
        'hzl',
        'oth'
    ].includes(passportData.ecl);

    // Validate the passport ID.
    // It must contain exactly nine digits.
    // Using a regular expression preserves leading zeroes.
    const passportID = /^\d{9}$/.test(passportData.pid);

    // Check whether every required field has a valid value.
    const isValid =
        birthYear &&
        issueYear &&
        expirationYear &&
        validHeight &&
        hairColor &&
        eyeColor &&
        passportID;

    // If all required fields are valid, the passport is valid.
    if (isValid) {

        // Increase the valid passport counter.
        validCount++;

    }
}

// Print the total number of valid passports.
console.log('Valid passports:', validCount);