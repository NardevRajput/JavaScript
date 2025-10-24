let NumArr = [1, 2, 3, 4, 5, 6, 7];

NumArr.forEach(function printVal(val) {
  console.log(val);
});


//By arrow fun
NumArr.forEach((val, idx, NumArr) => {
  console.log(val, idx, NumArr);
}); 