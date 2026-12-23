# Robot Rhythm

A tiny, self‑contained rhythm game that runs entirely in a browser tab.  
The page is a single `index.html` file with embedded CSS and JavaScript – no external assets, no libraries, no storage.  
The robot dances to a beat; tap or press any key to keep it moving. If you miss a beat, the robot loses health. When time runs out or health reaches zero, the game ends.

## Features

- **Touch & Keyboard support** – works on phones and computers.
- **Responsive layout** – adapts to any screen size.
- **Visual feedback** – flashing background, combo pop‑ups, particle bursts, **bright flash around the robot on successful hits**.
- **Sound** – optional beep for hits and a sad tone for misses. **Added a distinct sound effect when the robot lands on a note correctly**.
- **High‑score helper** – uses `window.TuniScores` to submit and display the top ten scores.
- **Restart button** – appears on the game‑over screen, allowing you to play again immediately.

## How to Play

1. Tap or press any key to start the game.  
2. A beat will appear as a flashing arrow.  
3. Hit the beat within 500 ms to earn points and keep the robot dancing.  
4. Miss a beat and you’ll lose health.  
5. The game lasts 10 seconds.  
6. When the game ends, you can submit your score, view the top ten, or press **Restart** to play again.

## Changes

- **Added a combo counter that tracks consecutive successful hits** (displayed in the top‑right corner and as pop‑ups).  
- **Added a sound effect for correct hits** (a short beep when the robot lands on a note).  
- Added a **Restart** button to the game‑over screen, which resets the game state and starts a new round immediately.  
- **Added a bright flash around the robot on successful hits** (visual feedback).

--- 