let arr = [1,2, 3, 4];
let sum = arr.reduce((result, currentVal) => {
  return result + currentVal;
});
console.log(sum);