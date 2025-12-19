const choiceButtons = document.querySelectorAll(".choice");
const resultText = document.getElementById("result");
const youEl = document.getElementById("rps-score-you");
const compEl = document.getElementById("rps-score-comp");
const tieEl = document.getElementById("rps-score-tie");
const resetBtn = document.getElementById("rps-reset");

const choices = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;
let tieScore = 0;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getGameResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "tie";
  }

  switch (playerChoice) {
    case "rock":
      return computerChoice === "scissors" ? "you" : "comp";
    case "paper":
      return computerChoice === "rock" ? "you" : "comp";
    case "scissors":
      return computerChoice === "paper" ? "you" : "comp";
    default:
      return "";
  }
}

function updateResult(player, computer, outcome) {
  switch (outcome) {
    case "you":
      resultText.textContent = `You win! ${player} beats ${computer}.`;
      break;
    case "comp":
      resultText.textContent = `You lose — ${computer} beats ${player}.`;
      break;
    case "tie":
      resultText.textContent = `Tie: you both chose ${player}.`;
      break;
    default:
      resultText.textContent = "";
  }

  youEl.textContent = playerScore;
  compEl.textContent = computerScore;
  tieEl.textContent = tieScore;
}

let _rpsPlayed = false;
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = getGameResult(playerChoice, computerChoice);

    if (!_rpsPlayed) {
      const PLAY_KEY = "revo_total_plays";
      localStorage.setItem(
        PLAY_KEY,
        String(Number(localStorage.getItem(PLAY_KEY) || 0) + 1)
      );
      const RPS_PLAY_KEY = "revo_plays_rps";
      localStorage.setItem(
        RPS_PLAY_KEY,
        String(Number(localStorage.getItem(RPS_PLAY_KEY) || 0) + 1)
      );
      _rpsPlayed = true;
    }

    if (result === "you") {
      playerScore++;
    } else if (result === "comp") {
      computerScore++;
    } else if (result === "tie") {
      tieScore++;
    }

    updateResult(playerChoice, computerChoice, result);
  });
});

resetBtn &&
  resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    tieScore = 0;
    youEl.textContent = playerScore;
    compEl.textContent = computerScore;
    tieEl.textContent = tieScore;
    resultText.textContent = "Make your move!";
  });
