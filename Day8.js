/*
 * Official Node.js documentation:
 * https://nodejs.org/api/fs.html
 * https://nodejs.org/api/path.html
 *
 * MDN documentation:
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
 */

// Import the built in File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Reads the puzzle input as text.
const input = fs.readFileSync(
    path.join(__dirname, 'input8.txt'),
    'utf8'
);

// Remove unnecessary whitespace around the entire input.
const cleanedInput = input.trim();

// Split the input into individual instructions.
const instructions = cleanedInput.split(/\r?\n/);

// Create a Set to store the instructions that have already been executed.
const executedInstructions = new Set();

// Start the instruction pointer at the first instruction.
let instructionPointer = 0;

// Initialize the accumulator to zero.
let accumulator = 0;

// Continue executing instructions while the instruction
// pointer is within the program.
while (instructionPointer < instructions.length) {

    // Check whether the current instruction has already been executed.
    if (executedInstructions.has(instructionPointer)) {

        // Stop execution because an infinite loop has been detected.
        break;

    }

    // Mark the current instruction as executed.
    executedInstructions.add(instructionPointer);

    // Split the instruction into its operation and argument.
    const [operation, argument] = instructions[instructionPointer].split(' ');

    // Convert the argument from a string into a number.
    const value = Number(argument);

    // Check which operation needs to be executed.
    if (operation === 'acc') {

        // Increase or decrease the accumulator by the argument.
        accumulator += value;

        // Move to the next instruction.
        instructionPointer++;

    } else if (operation === 'jmp') {

        // Jump to another instruction using the given offset.
        instructionPointer += value;

    } else if (operation === 'nop') {

        // Do nothing and move to the next instruction.
        instructionPointer++;
    }
}

// Print the accumulator value immediately before
// an instruction would be executed for the second time.
console.log('Accumulator value:', accumulator);