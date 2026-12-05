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
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set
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

// Create a Map to store the number of ways to reach each adapter.
const arrangements = new Map();

// There is exactly one way to start at the charging outlet.
arrangements.set(0, 1);

// Loop through each adapter, starting after the charging outlet.
for (let i = 1; i < adapters.length; i++) {

    // Get the current adapter's joltage rating.
    const currentAdapter = adapters[i];

    // Create a counter for the number of ways to reach this adapter.
    let ways = 0;

    // Check the previous three possible joltage ratings.
    for (let difference = 1; difference <= 3; difference++) {

        // Calculate the joltage rating of a possible previous adapter.
        const previousAdapter = currentAdapter - difference;

        // Check whether that previous adapter exists in the Map.
        if (arrangements.has(previousAdapter)) {

            // Add the number of ways to reach that previous adapter.
            ways += arrangements.get(previousAdapter);
        }
    }

    // Store the total number of ways to reach the current adapter.
    arrangements.set(currentAdapter, ways);
}

// Get the total number of arrangements needed to reach the device.
const totalArrangements = arrangements.get(deviceJoltage);

// Print the total number of valid adapter arrangements.
console.log('Total adapter arrangements:', totalArrangements);