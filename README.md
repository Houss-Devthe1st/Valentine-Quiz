# Valentine Quiz

A two-stage interactive Valentine's Day web experience built with vanilla HTML, CSS, and JavaScript.

## What It Does

**Stage 1 — Will You?** (`WillYou/`)  
Asks "Will you be my valentine?" The *No* button evades the cursor on hover, making it impossible to click. Clicking *Yes* triggers a celebration and redirects to the main game after a short delay.

**Stage 2 — Find Love** (`FindLove/`)  
Five valentine icons (❤️ 💕 🌹 💖 💗) are hidden across a dark screen. Moving the cursor reveals them through a glowing circular spotlight. Hovering over a revealed icon opens a trivia question. Answer all five correctly to unlock the victory screen.

## Project Structure

```
Valentine Quiz/
├── WillYou/
│   ├── MainQuestion.html   Entry point — the yes/no question
│   ├── script.js           Button evasion + redirect logic
│   └── style.css
└── FindLove/
    ├── FindLove.html       Main game page
    ├── script.js           Cursor tracking, reveal logic, question modal, audio
    ├── style.css
    ├── Sway.mp3            Background music
    ├── teddy-bear.png
    └── search.png          Favicon
```

## Running It

No build step or server required — open `WillYou/MainQuestion.html` directly in a browser.

> Browser autoplay policy mutes the background music on load. Click anywhere on the game screen to unmute.

## Tech Stack

- Vanilla HTML, CSS, JavaScript
- No frameworks, no dependencies
