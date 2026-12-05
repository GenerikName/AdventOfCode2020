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
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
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

    // Split the group into individual people's answers.
    const people = group.split(/\r?\n/);

    // Create a set containing the first person's answers.
    // These are the questions that could potentially
    // have been answered yes by everyone.
    const commonAnswers = new Set(people[0]);

    // Loop through the remaining people in the group.
    for (const person of people.slice(1)) {

        // Create a Set containing the current person's answers.
        const personAnswers = new Set(person);

        // Check each answer currently shared by the group.
        for (const answer of commonAnswers) {

            // If the current person did not answer yes
            // to this question, remove it from the set.
            if (!personAnswers.has(answer)) {

                commonAnswers.delete(answer);

            }
        }
    }

    // Add the number of answers shared by everyone
    // to the total count.
    totalCount += commonAnswers.size;
}

// Print the total number of questions answered yes by everyone.
console.log('Total yes answers:', totalCount);