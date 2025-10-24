let guessNum = 20;
let UserNum = prompt("Guess the game number");
while (UserNum != guessNum) {
    UserNum = prompt("You enter wrong Number, Guess again")
}
console.log("Yor Enter the right number");