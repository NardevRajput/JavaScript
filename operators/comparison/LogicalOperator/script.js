// comparison Operators

let a = 5;
let b = 3;

console.log("5 == 3", a == b); //false

console.log("5 != 3", a != b); //true

console.log("5 === 3", a === b); //false

console.log("5 !== 3", a !== b); //true

console.log("5 > 3", a > b); //true

console.log("5 < 3", a < b); //false

console.log("5 >= 3", a >= b); //true

console.log("5 <= 3", a <= b); //false



// I was just learning about comparison operators, but the AI code suggestions in VS Code 
// helped me understand these concepts more clearly and also improved my logical thinking.


console.log("5 > 3 && 5 != 3", a > b && a != b); //true

console.log("5 > 3 || 5 == 3", a > b || a == b); //true

console.log("!(5 > 3)", !(a > b)); //false

console.log("!(5 < 3)", !(a < b)); //true

console.log("5 > 3 ? 'Yes' : 'No'", a > b ? 'Yes' : 'No'); //Yes

console.log("5 < 3 ? 'Yes' : 'No'", a < b ? 'Yes' : 'No'); //No

console.log("Type of (5 == 3): ", typeof (a == b)); //boolean

console.log("Type of (5 + 3): ", typeof (a + b)); //number

console.log("Type of (5 > 3 ? 'Yes' : 'No'): ", typeof (a > b ? 'Yes' : 'No')); //string

console.log("5 == '5'", a == '5'); //true (loose equality)

console.log("5 === '5'", a === '5'); //false (strict equality)

console.log("5 != '5'", a != '5'); //false (loose inequality)

console.log("5 !== '5'", a !== '5'); //true (strict inequality)

console.log("null == undefined", null == undefined); //true (loose equality)

console.log("null === undefined", null === undefined); //false (strict equality)

console.log("NaN == NaN", NaN == NaN); //false

console.log("NaN === NaN", NaN === NaN); //false

console.log("Object.is(NaN, NaN)", Object.is(NaN, NaN)); //true

console.log("Object.is(0, -0)", Object.is(0, -0)); //false

console.log("0 === -0", 0 === -0); //true

console.log("5 > 3 > 2", a > b > 2); //false (5 > 3 is true, true > 2 is false)

console.log("5 < 3 < 2", a < b < 2); //true (5 < 3 is false, false < 2 is true)

console.log("'5' > 3", '5' > 3); //true (string '5' is converted to number 5)

console.log("'5' < 3", '5' < 3); //false (string '5' is converted to number 5)

console.log("'abc' > 'ab'", 'abc' > 'ab'); //true (lexicographical comparison)

console.log("'abc' < 'ab'", 'abc' < 'ab'); //false (lexicographical comparison)

console.log("'abc' > 'abcd'", 'abc' > 'abcd'); //false (lexicographical comparison)

console.log("'abc' < 'abcd'", 'abc' < 'abcd'); //true (lexicographical comparison)

console.log("'2' > '12'", '2' > '12'); //true (lexicographical comparison)

console.log("'2' < '12'", '2' < '12'); //false (lexicographical comparison)

console.log("true == 1", true == 1); //true (loose equality)

console.log("false == 0", false == 0); //true (loose equality)

console.log("true === 1", true === 1); //false (strict equality)