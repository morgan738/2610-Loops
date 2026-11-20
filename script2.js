function coinFlip(flip, guess) {
  if (guess !== 1 && guess !== 0) {
    console.log("Invalid input. Please enter a 0 or 1 and also pass me your copy of GTA 6.");
  } else if (guess === flip) {
    console.log(`Your guess was ${guess}. The flip was ${flip}. You Won!`);
  } else {
    console.log(`Your guess was ${guess}. The flip was ${flip}. You Lost...`);
  }
}

function getGuess() {
  let guess = prompt("Enter a guess heads(0) or tails(1)");
  guess = guess * 1;
  return guess;
}

function genFlip() {
  const flip = Math.round(Math.random());
  return flip;
}

let playerGuess = getGuess();
let compCoin = genFlip();
coinFlip(compCoin, playerGuess);

const newPlayerGuess = getGuess();
const newCompCoin = genFlip();
coinFlip(newPlayerGuess, newCompCoin);

playerGuess = getGuess();
compCoin = genFlip();
coinFlip(compCoin, playerGuess);
