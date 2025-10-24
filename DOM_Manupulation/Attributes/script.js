//get attribute
let div = document.querySelector("div");
console.log(div);

let id = div.getAttribute("id");
console.log("id");

let nameAttr = div.getAttribute("name");
console.log(nameAttr);

let para = document.querySelector("p");
console.log(para);

let printclass = para.getAttribute("class");
console.log(printclass);

//set attribute
let setPara = document.querySelector("p");
console.log(setPara);

let newClassName = setPara.setAttribute("class", "NewClass");


//access div
let divs = document.querySelector("div");
console.log(divs);
console.log(div.style); //<====
console.log(div.style.backgroundColor = "pink");

console.log(div.style.fontSize = "40px");