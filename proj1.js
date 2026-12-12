 const reactionArea = document.getElementById("reaction-area");
const gameMessage = document.getElementById("game-message");
const gameHint = document.getElementById("game-hint");
const statusLabel = document.getElementById("status-label");
const feedback = document.getElementById("feedback");

const lastTimeDisplay = document.getElementById("last-time");
const bestTimeDisplay = document.getElementById("best-time");
const attemptsDisplay = document.getElementById("attempts");
const resetButton = document.getElementById("reset-button");

let gameState = "ready";
let startTime = 0;
let timeoutId = null;
let attempts = 0;
let bestTime = null;

function showReadyScreen() {
  gameState = "ready";
  reactionArea.className = "reaction-area ready";
  gameMessage.textContent = "Click here to start";
  gameHint.textContent = "Wait for green, then click as fast as you can";
  statusLabel.textContent = "READY TO PLAY";
}

function startRound() {
  gameState = "waiting";
  reactionArea.className = "reaction-area waiting";
  gameMessage.textContent = "Wait for green...";
  gameHint.textContent = "Don't click yet!";
  statusLabel.textContent = "GET READY";
  feedback.textContent = "Stay focused. The colour will change after a short delay.";

  // Random delay prevents the player from predicting when green will appear.
  const randomDelay = Math.floor(Math.random() * 3000) + 1500;

  timeoutId = setTimeout(() => {
    gameState = "go";
    startTime = performance.now();
    reactionArea.className = "reaction-area go";
    gameMessage.textContent = "CLICK NOW!";
    gameHint.textContent = "Tap as quickly as possible";
    statusLabel.textContent = "GO!";
  }, randomDelay);
}

function finishRound() {
  const reactionTime = Math.round(performance.now() - startTime);
  attempts += 1;

  lastTimeDisplay.textContent = reactionTime;
  attemptsDisplay.textContent = attempts;

  if (bestTime === null || reactionTime < bestTime) {
    bestTime = reactionTime;
    bestTimeDisplay.textContent = bestTime;
    feedback.textContent = `New best score! Your reaction time is ${reactionTime} ms.`;
  } else {
    feedback.textContent = `Your reaction time was ${reactionTime} ms. Try to beat ${bestTime} ms!`;
  }

  gameState = "result";
  reactionArea.className = "reaction-area result";
  gameMessage.textContent = `${reactionTime} ms`;
  gameHint.textContent = "Click the box to play another round";
  statusLabel.textContent = "ROUND COMPLETE";
}

reactionArea.addEventListener("click", () => {
  if (gameState === "ready" || gameState === "result") {
    startRound();
  } else if (gameState === "waiting") {
    clearTimeout(timeoutId);
    gameState = "early";
    reactionArea.className = "reaction-area result";
    gameMessage.textContent = "Too soon!";
    gameHint.textContent = "Wait until the box turns green";
    statusLabel.textContent = "FALSE START";
    feedback.textContent = "You clicked before green appeared. Click the box to try again.";
  } else if (gameState === "go") {
    finishRound();
  }
});

resetButton.addEventListener("click", () => {
  clearTimeout(timeoutId);
  attempts = 0;
  bestTime = null;
  lastTimeDisplay.textContent = "—";
  bestTimeDisplay.textContent = "—";
  attemptsDisplay.textContent = "0";
  feedback.textContent = "Scores reset. Press the box to start a new round.";
  showReadyScreen();
});

showReadyScreen();
