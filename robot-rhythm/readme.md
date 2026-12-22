# Robot Rhythm

A tiny, self‑contained rhythm game where a cute robot dances to the beat.  
The game works on any screen size, with both touch and keyboard input.  
No external libraries, fonts, or network calls are used (except the provided
`window.TuniScores` helper for high scores).

## Changes
- **Added a live score counter** at the top of the screen (shows the distance‑based score while playing).
- Updated the UI to display the score alongside the beat counter.
- Minor adjustments to keep the new element styled and updated.

## How to Play
1. Press **Start Game** (or tap / press any key) to begin.  
2. The robot moves left‑right; a flashing arrow indicates each beat.  
3. Tap / press a key **on time** (within the hit window) to keep the robot dancing and increase your score.  
4. Misses reduce health; the game ends after 10 seconds or when health reaches 0.  
5. After the game, enter your name (max 16 chars) to submit the score and see the top ten.

Enjoy!  