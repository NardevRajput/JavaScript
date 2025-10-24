let btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", (evt) => {
  console.log("buton1 was clicked");
  console.log(evt);
  console.log(evt.type);
});

btn1.addEventListener("click", () => {
  console.log("buton1 was clicked- hanler2");
});



const handler3 = () => {
  console.log("buton1 was clicked- hanler3");
}

btn1.addEventListener("click", handler3);



btn1.addEventListener("click", () => {
  console.log("buton1 was clicked- hanler4");
});

// btn1.removeEventListener("click", () => {
//   console.log("Butten1 was clicked - handler3")
// }) 

btn1.removeEventListener("click", handler3);