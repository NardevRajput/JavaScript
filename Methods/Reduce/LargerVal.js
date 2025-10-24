let arr = [45, 85, 65, 25, 78, 65, 75, 85, 92, 17, 18, 88];

let larValue = arr.reduce((preValue, currVal) => {
  return preValue > currVal ? preValue : currVal;
});
console.log(larValue);