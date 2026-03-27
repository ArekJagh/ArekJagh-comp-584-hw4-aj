// ============================================
// HW4 JavaScript Foundations
// ============================================

// ----------------------------
// Section 1: Basic Rules and Data Types
// ----------------------------

// Exercise 1: Formatting and Naming (Code Correction)
// Fixed: camelCase variable name, proper indentation, semicolons
var thisIsANewVariable = 10;
if (thisIsANewVariable == 10) {
  // code block
}

// Exercise 2: Defining Core Data Types
let myString = `Hello, world`;       // string using backticks (template string)
let myFloat = 3.14;                  // number that is a float
let myBoolean = true;                // boolean value of true (no quotation marks)

// Exercise 3: Single-Line Comments
// currentScore stores the player's current points in the game
let currentScore = 95;

// Exercise 4: Equality Comparison
console.log('100' == 100);   // value equality (==) — true, ignores type
console.log('100' === 100);  // strict equality (===) — false, checks type too

// ----------------------------
// Section 2: Conditionals and Control Flow
// ----------------------------

// Exercise 5: Ternary Operator
let isWeekend = false;
let schedule;
schedule = isWeekend ? "Day off" : "Work day";
console.log(schedule); // "Work day"

// Exercise 6: If/Else Structure
let userAge = 16;
if (userAge >= 18) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}

// Exercise 7: Logical AND Operator
let hasPermission = true;
let itemCount = 3;
if (hasPermission && itemCount < 5) {
  console.log("Ready to process");
}

// Exercise 8: For Loop (runs exactly 5 times, logs 1 through 5)
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Exercise 9: Loop Control with break (stops when iteration reaches 7)
for (let i = 0; i <= 9; i++) {
  if (i === 7) {
    break;
  }
  console.log(i);
}

// Exercise 10: Do While Loop (runs at least once, condition is false so it never repeats)
let counter = 10;
do {
  console.log("Running once");
} while (counter < 1); // counter is 10, which is NOT less than 1, so loop stops after first run

// ----------------------------
// Section 3: Functions and Data Structures
// ----------------------------

// Exercise 11: Function Definition
function calculateArea(width, height) {
  return width * height;
}
let resultArea = calculateArea(5, 10);
console.log(resultArea); // 50

// Exercise 12: Array Manipulation
let fruitList = ['Apple', 'Banana'];
fruitList.push('Grape');          // 1. Add 'Grape' to the end
fruitList.shift();                // 2. Remove first item ('Apple')
console.log(fruitList.indexOf('Banana')); // 3. Log index of 'Banana' — now 0

// Exercise 13: Array Copying
// slice() does a SHALLOW copy — meaning primitive values (strings, numbers) are
// fully copied, but if the array contains objects or nested arrays, those are
// still references to the original. So changing a nested object in clonedData
// would also affect originalData. Be aware of this when working with complex arrays!
let originalData = [1, 2, 3, 4, 5];
let clonedData = originalData.slice(); // creates a separate shallow copy
console.log(clonedData); // [1, 2, 3, 4, 5]

// Exercise 14: Object Constructor
function Animal(species, sound) {
  this.species = species;
  this.sound = sound;
}

// Exercise 15: Object Instantiation
let dog = new Animal("Canine", "Woof");
let cat = new Animal("Feline", "Meow");
let animalArray = [dog, cat];
console.log(animalArray);
