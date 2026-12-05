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
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from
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

// Create a function to execute the boot code.
// The function returns whether the program terminated normally
// and the final accumulator value.
function runProgram(program) {

    // Create a Set to store instructions that have been executed.
    const executedInstructions = new Set();

    // Start the instruction pointer at the first instruction.
    let instructionPointer = 0;

    // Initialize the accumulator to zero.
    let accumulator = 0;

    // Continue while the instruction pointer is within the program.
    while (instructionPointer < program.length) {

        // Check whether the current instruction has already executed.
        if (executedInstructions.has(instructionPointer)) {

            // Return that the program entered an infinite loop.
            return {
                terminated: false,
                accumulator: accumulator
            };
        }

        // Mark the current instruction as executed.
        executedInstructions.add(instructionPointer);

        // Split the instruction into its operation and argument.
        const [operation, argument] = program[instructionPointer].split(' ');

        // Convert the argument into a number.
        const value = Number(argument);

        // Execute the current instruction.
        if (operation === 'acc') {

            // Increase or decrease the accumulator.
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

    // The program terminates normally when the instruction
    // pointer reaches exactly the position after the last instruction.
    return {
        terminated: instructionPointer === program.length,
        accumulator: accumulator
    };
}

// Loop through every instruction in the program.
for (let i = 0; i < instructions.length; i++) {

    // Split the current instruction into its operation and argument.
    const [operation, argument] = instructions[i].split(' ');

    // Only jmp and nop instructions can be changed.
    if (operation === 'acc') {
        continue;
    }

    // Create a copy of the original instructions.
    const modifiedInstructions = [...instructions];

    // Change jmp to nop or nop to jmp.
    const newOperation = operation === 'jmp' ? 'nop' : 'jmp';

    // Replace the current instruction with the modified operation.
    modifiedInstructions[i] = `${newOperation} ${argument}`;

    // Run the modified program.
    const result = runProgram(modifiedInstructions);

    // Check whether the modified program terminates normally.
    if (result.terminated) {

        // Print the accumulator value after successful termination.
        console.log('Accumulator value:', result.accumulator);

        // Stop searching because the corrupted instruction was found.
        break;
    }
}