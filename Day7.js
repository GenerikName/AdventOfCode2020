/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input7.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual bag rules.
const rules = cleanedInput.split(/\r?\n/);

// Create a Map to store which bags each bag color can contain.
const bagRules = new Map();

// Loop through each rule.
for (const rule of rules) {

    // Split the rule into the outer bag and its contents.
    const [outerBag, contents] = rule.split(' bags contain ');

    // Create an array to store the inner bag colors.
    const innerBags = [];

    // Check whether the outer bag contains other bags.
    if (contents !== 'no other bags.') {

        // Split the contents into individual bag descriptions.
        const containedBags = contents.split(', ');

        // Loop through each contained bag.
        for (const bag of containedBags) {

            // Extract the bag color, ignoring the quantity.
            const match = bag.match(/^\d+ (.+?) bags?\.?$/);

            // Store the inner bag color.
            innerBags.push(match[1]);

        }

    }
    // Store the outer bag and its possible contents in the Map.
    bagRules.set(outerBag, innerBags);
}

// Create a Set to store all bag colors that can contain shiny gold.
const possibleBags = new Set();

// Define a recursive function to find bags that can contain
// the specified bag color.
function findPossibleBags(targetBag) {

    // Loop through every bag rule.
    for (const [outerBag, innerBags] of bagRules) {

        // Check whether this outer bag can directly contain
        // the target bag.
        if (innerBags.includes(targetBag)) {

            // Only process this bag if it has not already been found.
            if (!possibleBags.has(outerBag)) {

                // Add the outer bag color to the Set.
                possibleBags.add(outerBag);

                // Recursively check which other bags can contain
                // this newly discovered outer bag.
                findPossibleBags(outerBag);
            }
        }
    }
}

// Start searching for bags that can contain a shiny gold bag.
findPossibleBags('shiny gold');

// Print the total number of different bag colors found.
console.log('Bag colors that can contain shiny gold:', possibleBags.size);