let heading = document.getElementById("myId");
console.dir(heading);

let secHeading = document.getElementsByClassName("myClass");
console.log(secHeading);

let para = document.getElementsByTagName("p");
console.log(para);

//document.querySelector("myId/ myClass / tag")

let firstEle = document.querySelector("p");
console.dir(firstEle);


let AllEle = document.querySelectorAll("p");
console.dir(AllEle);

let className = document.querySelectorAll(".myClass");
console.dir(className);

let byId = document.querySelector("#myId");
console.dir(byId);


