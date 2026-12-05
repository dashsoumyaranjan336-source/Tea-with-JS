"use strict" ; // treat all js code as newer version

// alert( 3 + 3 ) // we can use alert only in browser not in nodejs

// number => 2 to the power of 53

// bigint
let bigInt = BigInt("123456789012345678901234567890");
console.log(bigInt);

// string => ""
let myString = "Hello, World!";
console.log(myString);

// boolean => true or false
let myBoolean = true;
console.log(myBoolean);

// null => empty value
let myNull = null;
console.log(myNull);

// undefined
let myUndefined;
console.log(myUndefined);

// symbol => unique identifier
let mySymbol = Symbol("mySymbol");
console.log(mySymbol);

// object => key-value pairs
let myObject = {
    name: "John",
    age: 30
};
console.log(myObject);
console.log(typeof myObject);
console.log(typeof null); // object
console.log(typeof undefined); // undefined
