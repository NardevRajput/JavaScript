//push method
let food = ["Apple", "Papaya", "Lichi", "Banana"];
console.log(food.push("Orange", "chips"));
console.log(food);

//pop method
food.pop();
let delItem = food.pop();
console.log(food);

console.log("deleted item => ", delItem);

//toString
console.log(food.toString());

//concat
let vegetables = ["Brinjal", "Tomato", "Potato"];
console.log(food.concat(vegetables));

//unShift
vegetables.unshift("pumpkin"); //add item
console.log(vegetables);

//shit
food.pop(); // remove item
console.log(food);

//slice (Does not change original array)
console.log(food.slice(1, 3)); 

//splice (changing the original array)
//add, delete, replace elements 
let num = [1,2,4,5,6,7,8,93];
num.splice(2, 5, 101,102,103,104)
console.log(num);

//slice array using splice
num.splice(4); 
console.log(num);




