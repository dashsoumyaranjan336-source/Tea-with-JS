// console.log(5 > 3); // true
// console.log(5 < 3); // false
// console.log(2 >= 1); // true
// console.log(2 == 1); // false
// console.log(2 != 1); // true



console.log("2" > 1); // true
console.log("02" > 1); // true


// console.log(null > 0); // false
// In numeric comparison, null is converted to 0.
// So:
// 0 > 0  // false

// console.log(null == 0); // false
// null is only equal to undefined and not equal to any other value.

// console.log(null >= 0); // true
// In numeric comparison, null is converted to 0.
// So: 0 >= 0  // true


console.log(undefined > 0); // false
// In numeric comparison, undefined is converted to NaN.
// So: NaN > 0  // false

console.log(undefined == 0); // false
// undefined is only equal to null and not equal to any other value.

console.log(undefined < 0); // false
// In numeric comparison, undefined is converted to NaN.
// So: NaN < 0  // false

//! === (strict equality) and !== (strict inequality) operators do not perform type conversion.
console.log(5 === 5); // true
console.log(5 === "5"); // false
console.log(5 !== "5"); // true
