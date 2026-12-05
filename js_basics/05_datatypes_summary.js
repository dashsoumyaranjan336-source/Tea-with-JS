//! 1. Primitive Data Types - 7 types 
// - Number
// - String
// - Boolean
// - Undefined
// - Null
// - Symbol // unique and immutable value
const id = Symbol('123'); // unique identifier
const anotherId = Symbol('123');
console.log(id === anotherId); // false

// - BigInt
const bigNumber = 1234567890123456789012345678901234567890n;


//! 2. Non-Primitive(Reference) Data Types 
// Array
const heros = ["shaktiman", "naagraj", "doga", "dabang"];


// Object
const myObj = {
    name: "John",
    age: 30
};


// Function
const myFunc = function() {
    console.log("Hello, World!");
};