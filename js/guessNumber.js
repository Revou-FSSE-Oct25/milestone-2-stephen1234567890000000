const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("guessReset");
const messageText = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

const MAX_ATTEMPTS = 5;
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

let randomNumber = null;
let attemptsLeft = MAX_ATTEMPTS;

function initGame() {
  randomNumber = generateRandomNumber();
  attemptsLeft = MAX_ATTEMPTS;
  updateAttempts();
  showMessage(
    `Guess a number between ${MIN_NUMBER} and ${MAX_NUMBER}`,
    "#ffffff"
  );
  guessBtn.disabled = false;
  guessInput.disabled = false;
  guessInput.value = "";
  guessInput.focus();
}

function generateRandomNumber() {
  return Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;
}

function updateAttempts() {
  attemptsText.textContent = `Attempts left: ${attemptsLeft}`;
}

function showMessage(text, color) {
  messageText.textContent = text;
  messageText.style.color = color;
}

function endGame(finalMessage) {
  showMessage(finalMessage, "#ef4444");
  guessBtn.disabled = true;
  guessInput.disabled = true;
}

let _guessPlayed = false;
function checkGuess() {
  const userGuess = Number(guessInput.value);

  if (!userGuess) {
    showMessage("Please enter a valid number!", "#f59e0b");
    return;
  }

  if (!_guessPlayed) {
    const PLAY_KEY = "revo_total_plays";
    localStorage.setItem(
      PLAY_KEY,
      String(Number(localStorage.getItem(PLAY_KEY) || 0) + 1)
    );
    const GUESS_PLAY_KEY = "revo_plays_guess";
    localStorage.setItem(
      GUESS_PLAY_KEY,
      String(Number(localStorage.getItem(GUESS_PLAY_KEY) || 0) + 1)
    );
    _guessPlayed = true;
  }

  if (userGuess < MIN_NUMBER || userGuess > MAX_NUMBER) {
    showMessage(
      `Number must be between ${MIN_NUMBER} and ${MAX_NUMBER}`,
      "#f59e0b"
    );
    return;
  }

  attemptsLeft--;

  if (userGuess === randomNumber) {
    showMessage(`Correct! The number was ${randomNumber}.`, "#10b981");
    guessBtn.disabled = true;
    guessInput.disabled = true;
  } else if (attemptsLeft === 0) {
    endGame(`Game Over! The number was ${randomNumber}`);
  } else if (userGuess > randomNumber) {
    showMessage(`Too high!`, "#fbbf24");
  } else {
    showMessage(`Too low!`, "#fbbf24");
  }

  updateAttempts();
  guessInput.value = "";
}

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});

guessBtn.addEventListener("click", checkGuess);
resetBtn && resetBtn.addEventListener("click", initGame);

initGame();
