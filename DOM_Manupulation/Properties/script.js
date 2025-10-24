let btn = document.querySelector("#click-me");
console.dir(btn);

//return tag for element nodes
let printBtn = btn.tagName;
console.dir(printBtn);


//save in variable and print by console.log("");
dispatchEvent.innerText = "ABCD";

let div = document.querySelector("div");
console.dir(div);


//retun textual content of the element and all its children
let printinnerText = div.innerText;
console.dir(printinnerText);


let printinnerHTMl = div.innerHTML;
console.dir(printinnerHTMl);


//save in variable and print by console.log("");
div.innerHTML = "<div>Inner div</div>";

//return textual content even for hidden elements
let textCont = document.querySelector("h1");
console.dir(textCont);

let printHiddenCont = textCont.textContent;
console.dir(printHiddenCont);

