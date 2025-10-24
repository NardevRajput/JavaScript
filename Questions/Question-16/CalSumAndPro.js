let userInput = prompt("Please enter a number:");
 let arr = [];

 for(let i = 1; i <= userInput; i++) {
  arr[i - 1] = i;
 }
 console.log(arr);

 let sum = arr.reduce((result, currentVal) => {
  return result + currentVal;
 });
 console.log(sum);

 