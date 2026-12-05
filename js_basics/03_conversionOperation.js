// let score = 100
// console.log(typeof score); // number

// let scoreString = "100"
// console.log(typeof scoreString); // string
// console.log(Number(scoreString)); // 100

// let scoreInNumber = Number(scoreString);
// console.log(typeof scoreInNumber); // number

// let score2 = "100abc"
// console.log(typeof score2);
// console.log(Number(score2)); // NaN (Not a Number)

// let score3 = null
// console.log(typeof score3); // object
// console.log(Number(score3)); // 0

// let score4 = undefined
// console.log(typeof score4); // undefined
// console.log(Number(score4)); // NaN

// let score5 = true
// console.log(typeof score5); // boolean
// console.log(Number(score5)); // 1

// let score6 = "Tapu"
// console.log(typeof score6); // string
// console.log(Number(score6)); // NaN


// let isLoggedIn = 1

// let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn); // true

// let isLoggedIn2 = ""
// let booleanIsLoggedIn2 = Boolean(isLoggedIn2)
// console.log(booleanIsLoggedIn2); // false


// let isLoggedIn3 = "tapu"
// let booleanIsLoggedIn3 = Boolean(isLoggedIn3)
// console.log(booleanIsLoggedIn3); // true

// 1 => true
// 0 => false
// "" => false
// "tapu" => true


// let someNumber = 123
// let stringNumber = String(someNumber)
// console.log(stringNumber); // "123"
// console.log(typeof stringNumber); // string


//!NOTE :1) Number() tries to convert the entire string.
//      2) parseInt() reads the integer from the beginning until it encounters an invalid character.
//      3) Unary plus (+) tries to convert a value into a number.


// ************ Operations **************


let value = 3 
let negValue = -value
// console.log(negValue); // -3

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

// let str1 = "Tapu"
// let str2 = " Dash"
// let str3 = str1 + str2
// console.log(str3);

// console.log("1"+2); // "12"
// console.log(1+"2"); // "12"
// console.log("1"+2+2);// "122"
// console.log(1+2+"2");// "32"
// console.log((3+4)*5%3); // 2

console.log(+true); // 1
console.log(+false);// 0

// console.log(true+); // error

console.log(+""); // 0
console.log(+null); // 0
console.log(+undefined); // NaN

//! pre-increment (++x)

// Pre-increment increases the variable's value by 1 first, then uses the updated value.

// example:
// let x = 5;
// let y = ++x;
// console.log(x); // 6
// console.log(y); // 6

// ! post - increment (x++)

// Post-increment uses the variable's current value first, then increases it by 1.

// example:
// let x = 5;
// let y = x++;
// console.log(x); // 6
// console.log(y); // 5