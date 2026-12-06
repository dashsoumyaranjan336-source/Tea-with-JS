//! In JavaScript, the stack and heap are two different regions of memory used for storing data during program execution.
//! The stack is used for storing primitive values and references to objects in the heap.
//! The heap is used for storing objects and their properties.

// let stackVariable = 42; // This is a primitive value stored in the stack

// let heapVariable = { name: "John", age: 30 }; // This is an object stored in the heap 

let myName = "soumyaranjan";
let anotherName = myName; // anotherName is a copy of the value of myName
anotherName = "Tapu"; // Changing anotherName does not affect myName
console.log(myName);
console.log(anotherName);


let userOne = {
    email: "user1@gmail.com" ,
    upi: "user1@ybl"
}

let userTwo = userOne
userTwo.email = "user2@gmail.com"; // Changing userTwo's email also changes userOne's email because they reference the same object in the heap
console.log(userOne.email); // Output: "user2@gmail.com"
console.log(userTwo.email); // Output: "user2@gmail.com"