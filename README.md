# RevoFun Arcade

A small collection of lightweight, browser-based mini games built with plain HTML, Tailwind CSS and vanilla JavaScript. RevoFun is intended as an exercise in DOM-driven game logic, UX polish, and small stateful features saved in localStorage.

---

## Contents

- `index.html` — Dashboard and home page
- `games/guess-number.html` — Number Guessing game (1–100)
- `games/rps.html` — Rock Paper Scissors (single-player vs computer)
- `games/clicker.html` — Clicker challenge (10s high score)
- `js/` — JavaScript logic for each game and dashboard (`guessNumber.js`, `rps.js`, `clicker.js`, `dashboard.js`)


## Features

- Number Guessing: hints (too low / too high), attempt counter, reset
- Rock Paper Scissors: per-round result messages, running score and reset
- Clicker: 10-second challenge, local high score persistence
- Dashboard: animated cards, aggregated stats read from `localStorage`, per-game play counters
- Clean, minimal UI using Tailwind; all decorative emoji were replaced with inline SVGs for a professional look


## Local storage keys

The project stores small pieces of state in `localStorage`:

- `revo_click_high` — Clicker high score (number)
- `revo_total_plays` — Total game sessions started in this browser
- `revo_plays_guess` — Number Guess plays (incremented on first guess)
- `revo_plays_rps` — RPS plays (incremented on first move)
- `revo_plays_clicker` — Clicker plays (incremented when a session starts)


## Running locally

The site is static — you can open `index.html` directly in your browser, but some features (like relative asset loading) work better when served from a local web server. Options:

- Simple Python server:
  - `python -m http.server 8000` (Python 3)
  - Open `http://localhost:8000`
- VS Code: install Live Server extension and click "Go Live"


## Development notes

- Each game has isolated logic in `js/` and connects to its HTML page via element IDs.
- Dashboard animations live in `js/dashboard.js`. Cards are initially hidden with utility classes and are revealed when JavaScript runs.
- Per-game counters are incremented once per session (first interaction) and can be viewed on the dashboard.


## Testing

Manual testing steps:
1. Open `index.html` in your browser or via a local server.
2. Use the dashboard to navigate to each game page.
3. For Clicker: press "Start 10s", complete a round and check the high score and play counts on the dashboard.
4. For RPS & Number Guessing: make the first move/guess and verify that the dashboard's per-game counts increase (reload dashboard if needed).


## Design decisions

- No third-party game frameworks were used. The focus is on clear DOM APIs and compact, testable logic.
- Inline SVG icons used for a consistent, scalable visual language instead of emoji.
- `localStorage` provides a lightweight, persistent store for high scores and play counts.


## Next improvements (suggested)

- Add live UI updates without reload (already partially implemented via `storage` events; can add visual pulses when stats change).
- Add more games and a lightweight leaderboard (requires backend).
- Add unit tests for core game logic functions.


## Contributing

If you want to add features or fixes, please fork the repository, create a branch, and open a pull request with a concise description of your change.


## License

This project is provided as-is for learning and demonstration purposes. Include a license if you plan to publish or distribute.
