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

//i want to play the game 5 times
function startGameFor(timesToPlay) {
  let i = 0;
  for (; i < timesToPlay; i++) {
    const playerGuess = getGuess();
    const compCoin = genFlip();
    coinFlip(compCoin, playerGuess);
  }
}

//i dont know how many times the player wants to play
//player always plays once
//after they get a result, ask: do you want to play agian?
//if play again --> run game again
//if no play again --> stop

function playAgain() {
  const answer = confirm("Would you like to play again?");
  console.log(answer);
  return answer;
}

function startGameWhile() {
  let playingAgain = true;
  while (playingAgain) {
    //run game logic here
    const playerGuess = getGuess();
    const compCoin = genFlip();
    coinFlip(compCoin, playerGuess);
    playingAgain = playAgain();
  }
}

// i want the player to choose, do they want to play x amount of times
//or keep playhing endlessly?
//based on what they choose run either startgamefor --> x amount of times
//or run startgamewhile for endless

function checkWhileVer() {
  const answer = confirm("Would you like to play endlessly?");
  return answer;
}

function getAmountOfTimesToPlay() {
  let timesToPlay = prompt("Enter amount of times you want to play");
  timesToPlay = timesToPlay * 1;
  return timesToPlay;
}

function startGame() {
  const whileVer = checkWhileVer();
  if (whileVer) {
    startGameWhile();
  } else {
    const timesToPlay = getAmountOfTimesToPlay();
    startGameFor(timesToPlay);
  }
}

startGame();
