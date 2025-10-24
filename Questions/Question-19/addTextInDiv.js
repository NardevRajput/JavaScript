let divs = document.querySelectorAll(".Box");

// console.log(divs[0]);
// console.log(divs[1]);
// console.log(divs[2]);

// divs[0].innerText = "new String";
// divs[1].innerText = "new String";
// divs[2].innerText = "new String";

let idx = 1;
for(div of divs) {
  console.log(div.innerText);
  div.innerText = `New Value ${idx}`;
  idx++;
}