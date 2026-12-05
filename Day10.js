/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input10.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual numbers.
const adapters = cleanedInput.split(/\r?\n/).map(Number);

// Sort the adapters into ascending numerical order.
adapters.sort((a, b) => a - b);

// Add the charging outlet's joltage rating of 0.
adapters.unshift(0);

// The device's built-in adapter is always 3 jolts
// higher than the highest-rated adapter.
const deviceJoltage = adapters[adapters.length - 1] + 3;

// Add the device's built-in adapter to the end of the list.
adapters.push(deviceJoltage);

// Create counters for the different joltage differences.
let oneJoltDifferences = 0;
let threeJoltDifferences = 0;

// Loop through the adapters to compare consecutive ratings.
for (let i = 1; i < adapters.length; i++) {

    // Calculate the difference between the current adapter
    // and the previous adapter.
    const difference = adapters[i] - adapters[i - 1];

    // Check whether the difference is exactly 1 jolt.
    if (difference === 1) {

        // Increase the 1-jolt difference counter.
        oneJoltDifferences++;
    }

    // Check whether the difference is exactly 3 jolts.
    else if (difference === 3) {

        // Increase the 3-jolt difference counter.
        threeJoltDifferences++;
    }
}

// Multiply the number of 1-jolt differences
// by the number of 3-jolt differences.
const result = oneJoltDifferences * threeJoltDifferences;

// Print the number of each joltage difference.
console.log('1-jolt differences:', oneJoltDifferences);
console.log('3-jolt differences:', threeJoltDifferences);

// Print the final result.
console.log('Joltage difference product:', result);