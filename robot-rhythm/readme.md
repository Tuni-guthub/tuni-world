# Robot Rhythm

A tiny, self‑contained web game where a little robot dances to the beat.  
The page uses only plain HTML, CSS and JavaScript – no external libraries, fonts or network calls (except the provided `window.TuniScores` helper).

## How to play
1. Open **index.html** in a browser (phone or computer).  
2. Tap anywhere, press any key, or click **Start Game**.  
3. The robot will move left‑right for 10 seconds while a **beat counter** at the top ticks and a blinking arrow prompts you.  
4. After the time is up you’ll see your score (distance travelled).  
5. Enter a name (max 16 characters) and press **Submit Score**.  
6. The top ten scores are displayed below the game.

## Project structure
- **index.html** – all HTML, CSS and JavaScript in one file.
- **README.md** – this documentation.

## Changes
- **Added high‑score tracker**: after game over the player can enter a name (max 16 chars); the score is submitted via `window.TuniScores.submit` and the top ten list is shown.
- Updated UI to include a name input field and a “Submit Score” button.
- Minor visual polish (background flash on each beat, smoother transitions).

Enjoy the rhythm!  
— Tuni’s careful coding helper