//Strings
let str1 = "Hello World";
let srt2 = 'hello world';

console.log(str1);
console.log("length = ", str1.length);

console.log(str1[0]);
console.log(str1[1]);
console.log(str1[2]);
console.log(str1[3]);
console.log(str1[4]);

//Template Literals String
let sent = `This is a template literal`;
console.log(sent);
console.log(typeof sent);

//object
let obj = {
    item: "pen",
    price: 10,
    color: "Blue",
};

console.log("the cost of", obj.item, "is", obj.price, "rupees");

//&{obj.tem} => String Interpolation
let output = `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);


//define expressions in string interpolation
let sum = `sum of 2 and 3 is ${2 + 5}`;
console.log(sum);

//escape char
console.log("Hello\nWorld"); //new line
console.log("hello\tWorld"); //tab space