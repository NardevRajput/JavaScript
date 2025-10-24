//toUpperCase
let str = "hello world";
console.log(str.toUpperCase());

//toLowerCase
let str1 = "HELLO WORLD";
console.log(str1.toLowerCase());

//trim => remove whiteSpaces
let str2 = "     Hello World      ";
console.log(str2.trim());

//slice
console.log(str.slice(0, 7));   // O/p => hello w

//concatination
let str3 = "hello";
let str4 = "world";
// let conc = str3 + str4;
console.log(str3.concat(str4));

//replace
console.log(str.replace("hello", "HELLO")); // replace word, char

//replaceAll
console.log(str.replaceAll("hello world", "12345"));

//charAt
console.log(str.charAt(6)); //search char
