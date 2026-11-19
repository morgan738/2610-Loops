/**
 * coin flip game
 * have the computer generate a coin flip ---> heads or a tails
 * heads --> 0
 * tails --> 1
 * prompt the user to give me their guess of heads or tails
 * console log the result of the match
 * if the players guess matches the computers flip, they win
 * if not, player loses
 */

let flip = Math.round(Math.random());

let guess = prompt("Enter a guess heads(0) or tails(1)");
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("Invalid input. Please enter a 0 or 1.");
} else if (guess === flip) {
  console.log(`Your guess was ${guess}. The flip was ${flip}. You Won!`);
} else {
  console.log(`Your guess was ${guess}. The flip was ${flip}. You Lost...`);
}

flip = Math.round(Math.random());

guess = prompt("Enter a guess heads(0) or tails(1)");
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("put a 1 or a 0");
} else if (guess === flip) {
  console.log("flip --> ", flip);
  console.log("guess --> ", guess);
  console.log("you win!");
} else {
  console.log("flip --> ", flip);
  console.log("guess --> ", guess);
  console.log("you lose...");
}

flip = Math.round(Math.random());

guess = prompt("Enter a guess heads(0) or tails(1)");
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("put a 1 or a 0");
} else if (guess === flip) {
  console.log("flip --> ", flip);
  console.log("guess --> ", guess);
  console.log("you win!");
} else {
  console.log("flip --> ", flip);
  console.log("guess --> ", guess);
  console.log("you lose...");
}

alert("this is an alert");
