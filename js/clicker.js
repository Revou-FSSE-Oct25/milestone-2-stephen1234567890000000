const clickBtn = document.getElementById("clickBtn");
const startBtn = document.getElementById("startBtn");
const resetHighBtn = document.getElementById("resetHighBtn");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const messageText = document.getElementById("clickMessage");
const highEl = document.getElementById("highscore");

const GAME_DURATION = 10;
const HIGH_KEY = "revo_click_high";

let score = 0;
let timeLeft = GAME_DURATION;
let timerInterval = null;
let running = false;

function loadHigh() {
  highEl.textContent = localStorage.getItem(HIGH_KEY) || 0;
}

function updateUI() {
  scoreText.textContent = `Score: ${score}`;
  timerText.textContent = timeLeft;
}

function endGame() {
  clearInterval(timerInterval);
  running = false;
  clickBtn.disabled = true;
  startBtn.disabled = false;
  messageText.textContent = `Time's up — you clicked ${score} times!`;

  const high = Number(localStorage.getItem(HIGH_KEY) || 0);
  if (score > high) {
    localStorage.setItem(HIGH_KEY, score);
    messageText.textContent += " 🎉 New high score!";
    loadHigh();
  }
}

function startGame() {
  score = 0;
  timeLeft = GAME_DURATION;
  updateUI();
  messageText.textContent = "Go!";
  clickBtn.disabled = false;
  startBtn.disabled = true;
  running = true;
  const PLAY_KEY = "revo_total_plays";
  localStorage.setItem(
    PLAY_KEY,
    String(Number(localStorage.getItem(PLAY_KEY) || 0) + 1)
  );
  const CLICK_PLAY_KEY = "revo_plays_clicker";
  localStorage.setItem(
    CLICK_PLAY_KEY,
    String(Number(localStorage.getItem(CLICK_PLAY_KEY) || 0) + 1)
  );
  timerInterval = setInterval(() => {
    timeLeft--;
    updateUI();
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function resetHighscore() {
  localStorage.removeItem(HIGH_KEY);
  loadHigh();
  messageText.textContent = "Highscore reset.";
}

clickBtn.addEventListener("click", () => {
  if (!running) return;
  score++;
  updateUI();
});

startBtn.addEventListener("click", startGame);
resetHighBtn.addEventListener("click", resetHighscore);

loadHigh();
updateUI();
clickBtn.disabled = true;
