let ItemsPrice = [250, 645, 300, 900, 50];
let idx = 0;
for(let val of ItemsPrice) {
// console.log(`value at index ${idx} = ${val}`);
let offer = val / 10;
ItemsPrice[idx] = ItemsPrice[idx] - offer;
console.log(`Value after offer = ${ItemsPrice[idx]}`);
idx++;
}
