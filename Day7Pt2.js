/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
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

// Create a Map to store each bag color and its contents.
const bagRules = new Map();

// Loop through each rule.
for (const rule of rules) {

    // Split the rule into the outer bag and its contents.
    const [outerBag, contents] = rule.split(' bags contain ');

    // Create an array to store the inner bags and their quantities.
    const innerBags = [];

    // Check whether the outer bag contains other bags.
    if (contents !== 'no other bags.') {

        // Split the contents into individual bag descriptions.
        const containedBags = contents.split(', ');

        // Loop through each contained bag.
        for (const bag of containedBags) {

            // Extract the quantity and bag color.
            const match = bag.match(/^(\d+) (.+?) bags?\.?$/);

            // Convert the quantity into a number.
            const quantity = Number(match[1]);

            // Store the quantity and bag color together.
            innerBags.push({
                quantity: quantity,
                color: match[2]
            });
        }
    }
    // Store the outer bag and its contents in the Map.
    bagRules.set(outerBag, innerBags);
}

// Define a recursive function to count all bags inside a bag.
function countBags(bagColor) {

    // Get the bags contained inside the current bag.
    const innerBags = bagRules.get(bagColor);

    // Create a counter for the total number of bags.
    let totalCount = 0;

    // Loop through each bag inside the current bag.
    for (const bag of innerBags) {

        // Count the current bags and all bags inside them.
        // Multiply by the quantity because multiple copies
        // of the same bag may be required.
        totalCount += bag.quantity * (1 + countBags(bag.color));

    }

    // Return the total number of bags inside this bag.
    return totalCount;
}

// Count all individual bags inside one shiny gold bag.
const totalBags = countBags('shiny gold');

// Print the total number of required bags.
console.log('Total bags inside shiny gold:', totalBags);