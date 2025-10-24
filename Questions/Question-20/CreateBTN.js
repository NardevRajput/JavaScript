let btn = document.createElement("button");
let printInnTxt = btn.innerText = "click me";
console.log(btn);
console.log(printInnTxt);

btn.style.color = "red";
btn.style.backgroundColor = "yellow";

document.querySelector("body").prepend(btn);