/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input6.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual groups.
// Blank lines separate one group from another.
const groups = cleanedInput.split(/\r?\n\s*\r?\n/);

// Create a variable to store the total number of yes answers.
let totalCount = 0;

// Loop through each group.
for (const group of groups) {

    // Create a Set to store unique answers.
    // A Set automatically prevents duplicate answers.
    const uniqueAnswers = new Set();

    // Remove line breaks so all answers from the group
    // are combined into one string.
    const answers = group.replace(/\r?\n/g, '');

    // Loop through each answer in the group.
    for (const answer of answers) {

        // Add the answer to the set.
        // Duplicate answers are automatically ignored.
        uniqueAnswers.add(answer);

    }

    // Add the number of unique answers to the total count.
    totalCount += uniqueAnswers.size;

}

// Print the total number of yes answers across all groups.
console.log('Total yes answers:', totalCount);