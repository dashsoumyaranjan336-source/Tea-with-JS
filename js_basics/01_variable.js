const accountId = 144553
let accountEmail = "tapu@gmail.com"
var accountPassword = "12345"
let accountCity = "New York"
let accountState ;

// accountId = 2 (not allowed)

console.log(accountId);


accountEmail = "hc@gmail.com"
accountPassword = "212121" 
accountCity = "Los Angeles"
// accountState = "California"

console.table({accountId, accountEmail, accountPassword, accountCity,accountState})

/*
prefer not to use var 
Because of issue in block scope and functional scope .
*/