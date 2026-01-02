document.addEventListener("DOMContentLoaded", () => {
  initEntranceAnimation();
  initHoverEffect();
  initClickFeedback();
  initStats();
});

function initStats() {
  const high = localStorage.getItem("revo_click_high") || "0";
  const plays = localStorage.getItem("revo_total_plays") || "0";
  const guessPlays = localStorage.getItem("revo_plays_guess") || "0";
  const rpsPlays = localStorage.getItem("revo_plays_rps") || "0";
  const clickPlays = localStorage.getItem("revo_plays_clicker") || "0";

  const highEl = document.getElementById("stat-highscore");
  const playsEl = document.getElementById("stat-totalplays");
  const guessEl = document.getElementById("stat-plays-guess");
  const rpsEl = document.getElementById("stat-plays-rps");
  const clickEl = document.getElementById("stat-plays-clicker");

  if (highEl) highEl.textContent = high;
  if (playsEl) playsEl.textContent = plays;
  if (guessEl) guessEl.textContent = guessPlays;
  if (rpsEl) rpsEl.textContent = rpsPlays;
  if (clickEl) clickEl.textContent = clickPlays;
}

window.addEventListener("storage", (e) => {
  const interestingKeys = [
    "revo_click_high",
    "revo_total_plays",
    "revo_plays_guess",
    "revo_plays_rps",
    "revo_plays_clicker",
  ];
  if (interestingKeys.includes(e.key)) initStats();
});

function initEntranceAnimation() {
  const cards = document.querySelectorAll(".game-card, .stat-card");

  cards.forEach((card, index) => {
    const delay = index * 150;

    setTimeout(() => {
      card.classList.remove("opacity-0", "translate-y-6");
      card.classList.add("opacity-100", "translate-y-0");
    }, delay);
  });
}

function initHoverEffect() {
  const cards = document.querySelectorAll(".game-card");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("ring-2", "ring-indigo-500", "scale-105");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("ring-2", "ring-indigo-500", "scale-105");
    });
  });
}

function initClickFeedback() {
  const playButtons = document.querySelectorAll(".play-btn");

  playButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.add("scale-90");

      setTimeout(() => {
        button.classList.remove("scale-90");
      }, 150);
    });
  });
}