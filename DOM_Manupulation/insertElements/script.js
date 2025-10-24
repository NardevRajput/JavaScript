//add btn
let btn1 =  document.createElement("button"); 
btn1.innerText = "BTN1";
let div = document.querySelector("#Box1");
 //add at the end of the node
div.append(btn1);



 
 let btn2 =  document.createElement("button"); 
btn2.innerText = "BTN2";
let div2 = document.querySelector("#Box2");
//add at the start of the node
div2.prepend(btn2);



 let btn3 =  document.createElement("button"); 
btn3.innerText = "BTN3";
let div3 = document.querySelector("#Box3");
//add at the start of the node
div3.before(btn3);



 let btn4 =  document.createElement("button"); 
btn4.innerText = "BTN4";
let div4 = document.querySelector("#Box4");
//add at the start of the node
div4.after(btn4);

 
let para = document.createElement("p");
para.innerText = "This is a paragraph";
console.log(para.innerText);
//delete paragraph
para.remove();
console.log(para);

